import java.util.*;


import java.util.Arrays;

// Solution class to check if b[] is a subset of a[]
class Solution {
    // Function to perform binary search to check if an element is present in the array
    public boolean bSearch(int elem, int[] arr, int n) {
        int start = 0;
        int end = n - 1;

        // Perform binary search
        while (start <= end) {
            int mid = (start + end) / 2;

            // If element is found, return true
            if (arr[mid] == elem)
                return true;

            // If the element is greater than mid, search in the right half
            else if (arr[mid] < elem)
                start = mid + 1;

            // If the element is smaller than mid, search in the left half
            else
                end = mid - 1;
        }
        return false; // If the element is not found
    }

    // Function to check if b[] is a subset of a[]
    public boolean isSubset(int[] b, int m, int[] a, int n) {

        // Sort a[] for efficient binary search
        Arrays.sort(a);

        // If b[] has more elements than a[], it cannot be a subset
        if (m > n) return false;

        // For each element in b[], check if it exists in a[]
        for (int i = 0; i < m; i++) {
            boolean present = bSearch(b[i], a, n); // Check if b[i] is present in a[]

            // If any element from b[] is not present in a[], return false
            if (!present) return false;
        }

        // If all elements of b[] are found in a[], return true
        return true;
    }
}

// Driver class to test the solution
public class Main {
    public static void main(String[] args) {
        // Initialize arrays
        int[] b = {1, 3, 4, 5, 2};
        int[] a = {2, 4, 3, 1, 7, 5, 15};

        // Calculate the sizes of the arrays
        int m = b.length;
        int n = a.length;

        // Create an instance of Solution class
        Solution solution = new Solution();

        // Call the isSubset function
        boolean ans = solution.isSubset(b, m, a, n);

        // Output the result
        if (ans) {
            System.out.println("b[] is a subset of a[]");
        } else {
            System.out.println("b[] is not a subset of a[]");
        }
    }
}
