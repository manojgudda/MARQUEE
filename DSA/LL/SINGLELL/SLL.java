import java.util.*;

public class SLL {

  // defining the single linked list node
  static class Node {
    int data;
    Node next;

    Node(int x) {
      this.data = x;
      this.next = null;

    }
  }

  public static void main(String[] args) {
      
      int[] arr = {10, 20, 30, 40, 50};`
      // CREATING A head node 
      Node head = new Node(arr[0]);
      // creating a temp to move it 
      Node temp = head;

      for(int i = 1 ; i < arr.length; i++ ){
        Node newNode = new Node(arr[i]); // making the new node and using the arr[i] for each element in array
        temp.next = newNode; // add new data in next of head 
        temp = temp.next; // moving the head
      }
    

    // TRAVERSALL
    temp = head; // bring temp back to head 

      while( temp != null){
        System.out.print(temp.data+ " ");
        temp = temp.next;
      }

      // INSERTION IN THE BEGINNING 

    }
}