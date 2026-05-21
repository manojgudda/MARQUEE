import java.util.Scanner;
class Digitcounter{ // creating class count_num
    int count(int n){ // creating funcxtion count which takes integer n as input
        if (n == 0){
            return 1; // if the number is 0 then it has only one digit so returning 1 as output
        }
        
        int count = 0;  // count var for counting the each digit 

        while(n != 0){ // loop for counting the digits of the number
            int digit = n % 10;  // to get the last digit of the number
            System.out.println("Digit: "+ digit); // to print the counted digit
            n = n / 10; // to remove the count and last digit from the number  
            count++; // incrementing the count for each digit counted 
        }
        return count; // give the count of the digits in the number as output
    }
}


public class Count_Num{
    public static void main(String[]args){
        Scanner sc = new Scanner(System.in); // creating Scanner object 
        System.out.print("Enter the Number: "); // asking user to enter the number 
        int n = sc.nextInt(); // storing the user input in the variable n

        Digitcounter count1 = new Digitcounter(); // creating new object as count1 from the class count_num
        int result = count1.count(n); // calling the count function using the called object count1
        System.out.println("Total number of digits in the number : " + result); // printing the result as how much is the count
        sc.close();
        
    }
}