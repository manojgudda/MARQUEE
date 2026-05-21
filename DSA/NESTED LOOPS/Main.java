import java.util.*;

public class Main {
    public static void main(String[] args) {
        int n = 5;
        // code here
        for (int i = 1; i <= n; i++) { // creating the total rows
            for (int j = n; j > i; j--) {
                System.out.print(" "); // first half right triangle reverse 
            }
            for (int k = 2; k <= i; k++) { // second half right triangle 
                System.out.print("*");
            }
            for (int j = 2; j <= i; j++) { // second right angle tri angle 
                System.out.print("*");
            }
            System.out.println("*"); // row last next line skipper
        }
    }
}
