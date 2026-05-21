import java.util.Scanner;

class Sumofdigits{
    int sum(int n){
        int sum = 0;
        
        if (n == 0){
            return 0; // if the number is 0 then the sum of its digits is also 0 so returning 0 as output
        }

        System.out.println("Digits: ");
        while( n != 0){
            int digit = n % 10; // to get the last digit of the number
            System.out.print(digit + " ");
            sum = sum + digit;
            n = n / 10;
        }
        return sum;
    }
}

public class Sumof_digits {
    public static void main(String[]args){
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the Number: ");
        int n = sc.nextInt();

        Sumofdigits sum1 = new Sumofdigits();
        int result = sum1.sum(n);
        System.out.println("\n sum of the digits in the number : " + result);
        sc.close();
    }
}
