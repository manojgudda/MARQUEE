class Solution {
    public void printDiamond(int n) {
        for ( int i = 0 ; i < 2* n ; i++){
        int h = 1;
        for ( int j = 0 ; j < 2*n - 1; j++){
         
            // if (( i>= n  && i + j <= 2*n + 1 && i <= j+n) || ( i + j >= n - 1 && i >= j - n + 1 && i < n)){
            
            if ((i >= n && i + j <= 3 * n - 2 && i <= j + n) || (i + j >= n - 1 && i >= j - n + 1 && i < n)) {
              if(h == 1){
              System.out.print("*");
            }else{
              System.out.print("-");
            }
            h = 1 - h;
          }else{
             
            System.out.print("/");
          
          }
        }
        System.out.println();
      }
      }
    }
public class MainClass {
  public static void main(String[] args) {
    int n = 3;
    Solution s1 = new Solution();
    s1.printDiamond(n);
  }
}