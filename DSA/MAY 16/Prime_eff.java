import java.util.Scanner;

class prime_eff {
    boolean Isprime_eff(int n) {
        if (n == 1) {
            return false;
        }
        for (int i = 2; i * i <= n ; i++) {
            if (n % i == 0) {
                
                return false;
            }
        }
        return true;
    }
}

public class Prime_eff {
    public static void main(String[]args){
        Scanner sc  = new Scanner(System.in);
        prime_eff p1 = new prime_eff();
        System.out.print("enter the number to check for prime number : ");
        int n = sc.nextInt();
        if(p1.Isprime_eff(n)){
            System.out.println("the number " + n + " is a prime number ." );
        }else{
            System.out.println("the number " + n + " is not a prime number .");
        }
        sc.close();
    }
}
