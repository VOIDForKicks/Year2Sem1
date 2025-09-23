package lab2;

public class Factorial {
    private static int factorial(int n) {
        // Task 2
        int fact = 1;
        for (int j = 1; j <= n; j++){
            fact *= j;
        };
        return fact;
    }

    public static void main(String[] args) {
        System.out.println(factorial(5));
    }
}
