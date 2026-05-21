import java.util.Scanner;

class Digitscube{
    void cube(int n){
        int sum = 0;
        
        if ( n == 0){
            System.out.println("The cube of 0 is: 0");
            System.out.println("the number is an Armstrong number.");
            return ;
        }
        
        int originalNumber = n; // Store the original number to compare later
        
        while ( n != 0){
            int digit = n % 10;
            int cubeofdigit = digit * digit * digit;
            System.out.println("Digit: " + digit + " Cube: " + cubeofdigit);
            sum = sum + cubeofdigit;
            n = n / 10;
        }
        System.out.println("The cube of the number is: " + sum);
        if (sum == originalNumber) {
            System.out.println("the number " + originalNumber + " is an Armstrong number.");
        } else {
            System.out.println("the number " + originalNumber + " is not an Armstrong number.");
        }
    }
}

public class Armstrong {
    public static void main(String[]args){
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the Number:");
        int n = sc.nextInt();
        Digitscube cube1 = new Digitscube();
        cube1.cube(n);
        sc.close();
    }
}