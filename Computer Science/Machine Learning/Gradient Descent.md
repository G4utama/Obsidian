> [!info] Def
> Il Gradient Descent è una tecnica che consente di ottenere i punti di minimo di una funzione.

La formula è:
$$
\theta_{k+1} = \theta_k - \eta \nabla J(\theta_k)
$$
Dove $\eta$ è detto learning rate e rappresenta la lunghezza del "passo" che l’algoritmo compie nel verso della discesa più rapida.

> [!failure] Cons
> Un learning rate troppo elevato rischia di non far convergere l’algoritmo, mentre uno troppo basso aumenta il tempo di convergenza.

Per calcolare il gradiente il costo viene calcolato su tutto il training set e dopo ogni aggiornamento il gradiente viene ricalcolato per il nuovo vettore $\theta_{k+1}$. Questo metodo è chiamato **Batch Gradient Descent**.

Per una corretta implementazione è necessario aggiornare tutti i parametri simultaneamente:
$$
\theta_0 = \theta - \eta \cfrac{\partial}{\partial\theta_0} J(\theta_0, \theta_1) \\
\theta_1 = \theta - \eta \cfrac{\partial}{\partial\theta_1} J(\theta_0, \theta_1) \\

$$
Dove $h(x)$ è la **funzione di predizione** e $J(\theta)$ la **funzione di costo**.