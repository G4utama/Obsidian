> [!info] Def
> La Regolarization è la metodologia per mantenere un modello con un numero immenso di variabili e quindi un modello dettagliato, ma pesando diversamente le variabili durante la fase di dataset per calibrare i pesi e non cadere in casi di [[Overfitting]].

La Regolarization funziona aggiungendo la penalità associativa ai valori di coefficiente all’errore di ipotesi.

Il valore $\lambda$ viene deciso/calcolato tramite metodo di [[Gradient Descent]], il quale si aggiorna con una velocità decisa, fino a trovare il minimo locale in un determinato numero di iterazioni.