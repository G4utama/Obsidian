> [!info] Def
> $O(g(n) = \{ f(n) \;|\; \exists c>0, \exists n_0, \forall n \geq n_0, 0 \leq f(n) \leq c g(n) \}$

> [!example] Example
> $f(n) = 2n^2 + 5n + 3 = O(n^2)$
> $2n^2 + 5n + 3 \leq cn^2$
> $c = 3$
> $2n^2 + 5n + 3 \leq 3n^2$
> $n^2 - 5n - 3 \geq 0$
> $\cfrac{5 \pm \sqrt{5^2 + 4 \cdot 3}}{2} = \cfrac{5 \pm \sqrt{37}}{2} = \begin{cases} \sim -0.5 \\ \sim 5.5 \end{cases} \Rightarrow n_0 = 6$
> $\begin{rcases} c = 3 \\ n_0 = 6 \quad \forall n \geq n_0 \\ f(n) = 2n^2 + 5n + 3 \leq cn^2 \end{rcases} \Rightarrow f(n) = O(n^2)$
