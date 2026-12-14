> [!info] Def
> Il Bias è l'errore prodotto da assunzioni sbagliate presenti nell'algoritmo di apprendimento.

È un fenomeno che distorce il risultato di un algoritmo a favore o contro un'idea.

La distorsione è considerata un errore sistematico che si verifica nel modello di apprendimento automatico stesso a causa di ipotesi errate nel processo di machine learning.

Un bias elevato può fare in modo che l'algoritmo non individui correttamente le relazioni tra le feature e le classi target, questo fenomeno è detto [[Underfitting]].
Il Bias può essere:
- **Induttivo**: la selezione di un algoritmo di apprendimento implica delle assunzioni rispetto allo spazio delle ipotesi $h$.
  Esempio: un algoritmo di regressione lineare assume una relazione lineare tra le feature degli esempi. Un algoritmo nearest neighbor assume che gli esempi vicini tra loro condividono la stessa classe.
  Questo tipo di assunzioni possono essere di due tipi:
	- Restrittive: che limitano lo spazio delle ipotesi.
	- Di preferenza: che impongono un ordine sullo spazio delle ipotesi.
- **Algoritmico**: errori sistematici e ripetuti in un sistema che generano risultati scorretti, privilegiando un gruppo arbitrario di utenti invece di un altro. Molte delle volte non è dovuta dall'algoritmo, ma dai dataset forniti con dati incompleti o focalizzati su un certo tipo rispetto che ad un altro.
  Esempio: un algoritmo di riconoscimento facciale, per le persone occidentali abbiamo una accuratezza del 99% rispetto ai caucasici che è del 70%, per le persone di colore del 60% arrivando in certi casi critici per le donne di colore.