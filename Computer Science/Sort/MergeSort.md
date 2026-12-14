
```c
MergeSort(A, p, r)
  	if p<r
	    q = (p+r)/2
        MergeSort(A, p, q)
        MergeSort(A, q+1, r)
        Merge(A, p, q, r)
```

```c
Merge(A, p, q, r)
  	n_1 = q-p+1
	n_2 = r-q
    L[1 .. n_1+1]
    R[1 .. n_2+1]
    for i=1 to n_1
	    L[i] = A[p+i-1]
    for j=1 to n_2
      	R[j] = A[p+i-1]
    L[n_1+1] = R[n_2+1] = inf
    i = j = 1
    for k = p to r
      	if L[i] <= R[j]
          	A[k] = L[i]
          	i++
        else
          	A[k] = R[j]
            j++
```
