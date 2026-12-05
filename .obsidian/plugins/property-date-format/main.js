"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => PropertyDateFormat
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");

// src/dates.ts
function display(moment2, value, kind, dateFmt, timeFmt) {
  if (!value) return "";
  const m = moment2(value, kind === "date" ? "YYYY-MM-DD" : ["YYYY-MM-DDTHH:mm", "YYYY-MM-DDTHH:mm:ss"], true);
  if (!m.isValid()) return value;
  return kind === "date" ? m.format(dateFmt) : m.format(`${dateFmt} ${timeFmt}`);
}
function parse(moment2, text, kind, dateFmt, timeFmt) {
  const t = text.trim();
  if (!t) return "";
  const formats = kind === "date" ? [dateFmt, "YYYY-MM-DD"] : [`${dateFmt} ${timeFmt}`, `${dateFmt} HH:mm`, "YYYY-MM-DD HH:mm", "YYYY-MM-DDTHH:mm", dateFmt, "YYYY-MM-DD"];
  for (const f of formats) {
    const m = moment2(t, f, true);
    if (m.isValid()) return kind === "date" ? m.format("YYYY-MM-DD") : m.format("YYYY-MM-DDTHH:mm");
  }
  return null;
}
var DATE_PRESETS = ["YYYY-MM-DD", "DD.MM.YYYY", "DD/MM/YYYY", "MM/DD/YYYY", "D MMM YYYY", "ddd, D MMM YYYY", "MMMM D, YYYY"];
var TIME_PRESETS = ["HH:mm", "h:mm A"];

// src/main.ts
var DEFAULTS = { dateFormat: "YYYY-MM-DD", timeFormat: "HH:mm" };
var M = import_obsidian.moment;
var DONE = "pdfDone";
var PropertyDateFormat = class extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULTS };
    this.redraws = [];
  }
  async onload() {
    this.settings = { ...DEFAULTS, ...await this.loadData() };
    this.addSettingTab(new FormatTab(this.app, this));
    this.app.workspace.onLayoutReady(() => {
      this.scan(document.body);
      this.observer = new MutationObserver((muts) => {
        for (const m of muts) m.addedNodes.forEach((n) => n.instanceOf(HTMLElement) && this.scan(n));
      });
      this.observer.observe(document.body, { childList: true, subtree: true });
    });
  }
  onunload() {
    this.observer?.disconnect();
    document.querySelectorAll(".pdf-field").forEach((el) => el.remove());
    document.querySelectorAll("input.pdf-native").forEach((el) => {
      el.classList.remove("pdf-native");
      el.parentElement?.removeClass("pdf-host");
      delete el.dataset[DONE];
    });
  }
  async save() {
    await this.saveData(this.settings);
    this.redraws = this.redraws.filter((r) => (r(), true));
  }
  scan(root) {
    const inputs = root.matches?.("input.mod-date, input.mod-datetime") ? [root] : Array.from(root.querySelectorAll("input.mod-date, input.mod-datetime"));
    for (const input of inputs) if (!input.dataset[DONE]) this.enhance(input);
  }
  /** Put a text field in the user's format in front of Obsidian's native date input. The native input keeps the value. */
  enhance(native) {
    native.dataset[DONE] = "1";
    const kind = native.type === "datetime-local" ? "datetime" : "date";
    const wrap = createDiv({ cls: "pdf-field" });
    const text = wrap.createEl("input", { type: "text", cls: "metadata-input metadata-input-text pdf-text" });
    text.placeholder = "Empty";
    const pick = wrap.createDiv({ cls: "clickable-icon pdf-pick", attr: { "aria-label": "Pick a date" } });
    (0, import_obsidian.setIcon)(pick, kind === "date" ? "calendar" : "calendar-clock");
    native.insertAdjacentElement("beforebegin", wrap);
    native.classList.add("pdf-native");
    native.parentElement?.addClass("pdf-host");
    const s = () => this.settings;
    const redraw = () => {
      if (document.activeElement !== text) text.value = display(M, native.value, kind, s().dateFormat, s().timeFormat);
      text.title = native.value;
    };
    redraw();
    this.redraws.push(redraw);
    let committing = false;
    const commit = () => {
      const v = parse(M, text.value, kind, s().dateFormat, s().timeFormat);
      if (v === null) {
        text.addClass("pdf-bad");
        text.title = `Can't read this date. Use ${s().dateFormat}${kind === "datetime" ? " " + s().timeFormat : ""}, or YYYY-MM-DD.`;
        return;
      }
      text.removeClass("pdf-bad");
      if (v !== native.value) {
        committing = true;
        native.value = v;
        native.dispatchEvent(new Event("input", { bubbles: true }));
        native.dispatchEvent(new Event("change", { bubbles: true }));
        native.dispatchEvent(new FocusEvent("blur"));
        committing = false;
      }
      redraw();
    };
    text.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commit();
        text.blur();
      }
      if (e.key === "Escape") {
        text.removeClass("pdf-bad");
        text.blur();
        redraw();
      }
    });
    text.addEventListener("blur", commit);
    native.addEventListener("change", () => {
      redraw();
      if (!committing) native.dispatchEvent(new FocusEvent("blur"));
    });
    pick.addEventListener("click", () => {
      try {
        native.showPicker();
      } catch {
        native.focus();
      }
    });
  }
};
var FormatTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl: el } = this;
    el.empty();
    const p = this.plugin;
    const sample = () => `${M("2026-03-09T14:05").format(p.settings.dateFormat)} ${M("2026-03-09T14:05").format(p.settings.timeFormat)}`;
    const preview = el.createEl("p", { text: "" });
    const show = () => preview.setText(`9 March 2026, 14:05 shows as: ${sample()}`);
    new import_obsidian.Setting(el).setName("Date format").setDesc("How dates look in Properties. Uses Moment.js tokens (YYYY, MM, DD, MMM, ddd).").addDropdown((d) => {
      for (const f of DATE_PRESETS) d.addOption(f, `${f}  (${M("2026-03-09").format(f)})`);
      if (!DATE_PRESETS.includes(p.settings.dateFormat)) d.addOption(p.settings.dateFormat, p.settings.dateFormat);
      d.setValue(p.settings.dateFormat).onChange(async (v) => {
        p.settings.dateFormat = v;
        await p.save();
        this.display();
      });
    }).addText((t) => t.setPlaceholder("custom, e.g. DD MMM YYYY").setValue(p.settings.dateFormat).onChange(async (v) => {
      if (v.trim()) {
        p.settings.dateFormat = v.trim();
        await p.save();
        show();
      }
    }));
    new import_obsidian.Setting(el).setName("Time format").setDesc("For date & time properties. HH:mm is 24-hour, h:mm A is 12-hour.").addDropdown((d) => {
      for (const f of TIME_PRESETS) d.addOption(f, `${f}  (${M("2026-03-09T14:05").format(f)})`);
      if (!TIME_PRESETS.includes(p.settings.timeFormat)) d.addOption(p.settings.timeFormat, p.settings.timeFormat);
      d.setValue(p.settings.timeFormat).onChange(async (v) => {
        p.settings.timeFormat = v;
        await p.save();
        show();
      });
    });
    el.append(preview);
    show();
    el.createEl("p", { cls: "setting-item-description", text: "Only the display changes. Your notes keep the standard YYYY-MM-DD value, so Bases, Dataview and other apps read them as before. You can type a date in your format or as YYYY-MM-DD." });
  }
};

/* nosourcemap */