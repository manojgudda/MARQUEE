import java.util.Scanner;
public class sqnum{
    public static void main(String[]args){
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter the range start: ");
        int start = sc.nextInt();
        System.out.print("Enter the range end: ");
        int end = sc.nextInt();
        for(int i = start; i < end ; i++){
            if( i*i > start && i*i < end){
                System.out.println("the number" + i + " is a square number between " + start + " and " + end + ".");
            }
        }
        sc.close();
    }
}