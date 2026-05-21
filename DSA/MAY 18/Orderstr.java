import java.util.ArrayList;     
import java.util.Scanner;
public class Orderstr{
    public static void main(String[]args){
Scanner sc = new Scanner(System.in);

    ArrayList<String> orders = new ArrayList<>();
        while(true){
            System.out.println("Enter the order (or type 'exit' to finish): ");
            String order = sc.nextLine();  
            orders.add(order);
            if (order.equalsIgnoreCase("exit")) {
                System.out.println("Orders in reverse order:");
                for (int i = 0; i <= orders.size(); i++) {
                    System.out.println(orders.get(i));
                }
                System.out.println("All orders have been processed. Exiting the program.");
                break;
            }
            sc.close();
        }
    }
}