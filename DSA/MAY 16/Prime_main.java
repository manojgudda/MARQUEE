import java.util.Scanner;

public class Prime_main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter the number : ");
        int n = sc.nextInt();
        if (n > 1) {
            int count = 0;
            for (int i = 1; i <= n; i++) {
                if (n % i == 0) {
                    count++;
                }
            }
            if (count == 2) {
                System.out.println(n + " is a prime number.");
            } else {
                System.out.println(n + " is not a prime number.");
            }
        } else {
            System.out.println(n + " is not a prime number.");
        }
        sc.close();
    }
}

// import java.util.Scanner;

// public class PrimeMain {
//     public static void main(String[] args) {
//         Scanner sc = new Scanner(System.in);
//         System.out.print("Enter the number: ");
        
//         // Using long to support much larger numbers
//         long n = sc.nextLong(); 
        
//         if (isPrime(n)) {
//             System.out.println(n + " is a prime number.");
//         } else {
//             System.out.println(n + " is not a prime number.");
//         }
        
//         sc.close();
//     }

//     // Highly optimized helper method
//     public static boolean isPrime(long n) {
//         // 1 or less are not prime
//         if (n <= 1) return false;
        
//         // 2 and 3 are prime
//         if (n <= 3) return true;
        
//         // Eliminate multiples of 2 and 3 immediately
//         if (n % 2 == 0 || n % 3 == 0) return false;
        
//         // Check factors up to the square root of n
//         // Increment by 6 to skip even numbers and multiples of 3
//         for (long i = 5; i * i <= n; i += 6) {
//             if (n % i == 0 || n % (i + 2) == 0) {
//                 return false;
//             }
//         }
        
//         return true;
//     }
// }