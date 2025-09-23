package lab2;

import java.util.Random;

public class InsertionSort {
    private int A[];

    public InsertionSort(int n, int min, int max)
    {
        A = new Random(42).ints(n, min, max).toArray();
    }

    public void print()
    {
        for (int i=0; i<A.length; i++)
        {
            System.out.print(A[i] + " ");
        }
        System.out.println();
    }

    public void sort() {
        // Task 3;
        int n =10;
        for(int j = 1; j < n; j++){
            int k = A[j], i = j-1;
            while (i >= 0 && A[i] > k){
                A[i+1] = A[i];
                i = i - 1;
            }
            A[i+1] = k;
        }
    }

    public static void main(String[] args) {
        InsertionSort A = new InsertionSort(10, 0, 100);
        A.print();
        A.sort();
        A.print();
    }
}
