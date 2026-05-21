import java.util.Scanner;
class cube_series{
 long sumofseries(int n){
     long sum = 0;
        for(int i = 1; i <= n; i++){
            int cude = i*i*i;
            sum = sum + cude;
            System.out.print( "sum of " + i + "^3 = " + sum);
             System.out.println("");
        }
        return sum;
    }
}
public class cube_series_Main{
    public static void main(String[]args){
     Scanner sc = new Scanner(System.in);
     System.out.print("enter the number of terms:");
     int n = sc.nextInt();
     cube_series cube1 = new cube_series(); // object is created for cube_series class
     long result = cube1.sumofseries(n); // cube1 is object of cube_series class
     System.out.println("Sum of the series: " + result);
     sc.close();
    }
}