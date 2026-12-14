```c
MaxHeapify(A, i)
    l = Left(i)
    r = Right(i)
    if l <= A.size and A[l] > A[i]
	    max = l
    else
      	max = i
    if r <= A.size and A[r] > A[max]
      	max = r
    if max != i
      	A[i] <-> A[max]
	    MaxHeapify(A, max)
```
  
```c
BuildMaxHeap(A)
	A.size = A.length
    for i = (A.size)/2 down to 1
		MaxHeapify(A, i)
```