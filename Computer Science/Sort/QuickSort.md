```c
QuickSort(A, p, r)
    if p<r
	    q = Partition(A, p, r)
        QuickSort(A, p, q-1)
        QuickSort(A, q+1, r)
```
  
```c
Partition(A, p, r)
    x = A[r]
    i = p-1
    for j = p to r - 1
	    if A[j] <= x
	        i = i + 1
            A[i] <-> A[j]
  	A[r] <-> A[i+1]
    return i+1
```
