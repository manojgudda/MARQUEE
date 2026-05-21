import java.util.Stack;
import java.util.Scanner;

public class Orderstrex1{ // creating the class
    public static void main(String[]args){
        Scanner sc = new Scanner(System.in); // creating the Scanner obj to take input from the user
        Stack<String> orders = new Stack<>(); // creating a stack to store the orders
        String order; // variable to store the current order

        while(true){
            System.out.print("Enter the order (or type 'exit' to quit taking orders):");
            order = sc.nextLine();
            if (order.equals("exit")){
                System.out.println("orders in reverse order:");
                while (!orders.isEmpty()){
                    System.out.println(orders.pop());
                }
                break;
            }else{
                orders.push(order);
            }
        }
        sc.close();

    }
}