import java.util.Scanner;

class Reversedigits{ // creating a class for the reversing the digits 
    int revdigi(int n){ // creating a func for  
         int rev = 0;
         while( n != 0 ){
            int digit = n % 10;
            rev = rev * 10 + digit;
            n = n / 10;
        }
        return rev;
    }
}

public class Reverse_digits{
    public static void main(String [] args){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Reversedigits r1 = new Reversedigits();
        r1.revdigi(n);
        sc.close();
    }
}