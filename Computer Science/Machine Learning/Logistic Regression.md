> [!info] Def
> La [[Logistic Regression]] è un algoritmo di [[Supervised Learning]] che costruisce un modello probabilistico lineare di [[Classification]] dei dati. 

È usata nel machine learning per l'addestramento di un algoritmo nella [[Classification]] supervisionata dei dati usati per stimare due risultati e solo due.

L’algoritmo stima la probabilità di occorrenza di un evento adattando i dati a una funzione logistica. Essa è ottenuta dall’espressione:
$$
h_\theta(x) = \theta^Tx \\
g(z) = \cfrac{1}{1+e^{-z}}
$$

La funzione di costo per la Logistic Regression è la seguente:
$$
J(\theta) = -\cfrac{1}{m} \bigg[ \sum_{i=1}^m y^i \log(h_\theta(x^i)) + (1-y^i) \log(1-h_\theta(x^i)) \bigg]
$$

Con [[Regolarization]] diventa:
$$
J(\theta) = -\cfrac{1}{m} \bigg[ \sum_{i=1}^m y^i \log(h_\theta(x^i)) + (1-y^i) \log(1-h_\theta(x^i)) \bigg] + \cfrac{\lambda}{2m} \sum_{j=1}^m \theta_j^2
$$

La differenza tra Logistic Regression e [[Linear Regression]] è ampia. La Logistic Regression è un modello di [[Classification]], mentre la [[Linear Regression]] è un algoritmo regressore che restituisce come risposta un altro valore tramite l’interpolazione dei dati.

> [!failure] Cons
> Il difetto della Logistic Regression è che la funzione non è convessa come nella [[Linear Regression]], ma tende ad essere più ondulata.
