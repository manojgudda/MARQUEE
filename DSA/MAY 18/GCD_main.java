import java.util.Scanner;
class GCD{
    int gcd (int a , int b){
        while(b != 0){
            int rem = a % b ;
            a = b;
            b = rem;
        }
        return a;
    }
}

public class GCD_main{
    public static void main(String[]args){
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter the first number: ");
        int a = sc.nextInt();
        System.out.print("Enter the second number: ");
        int b = sc.nextInt();

        GCD gcd1 = new GCD();
        int result = gcd1.gcd(a, b);
        System.out.println("The GCD of " + a + " and " + b + " is: " + result);
        sc.close();
    }
}