# Shift Rotation Scheduler

## Problem Description
Efficiently rotate a sequence of employee shifts to the right by a specified number of steps. This is a common requirement in workforce management where shift assignments rotate periodically to ensure fairness and coverage.

## Input
- An array of employee names or IDs.
- A positive integer `k` representing the number of rotation steps.
- Example: Employees `["Alice", "Bob", "Charlie", "David"]`, Rotation `2`
- Output: `["Charlie", "David", "Alice", "Bob"]`

## Demo Code Structure
```javascript
function rotateShifts(employees, k) {
    // Variable to store rotated sequence
    
    // Normalizing rotation steps (k % length)
    
    // Loop for rotation or slice/concat logic
        // Extract the last k elements
        // Extract the remaining elements
        // Combine them in rotated order
        
    // Update display with new sequence
}
```

## Explanation
To rotate an array by `k` steps:
1.  **Normalize**: If `k` is larger than the array length, use `k % length`.
2.  **Split**: Divide the array into two parts: the last `k` elements and the rest.
3.  **Combine**: Place the last `k` elements at the beginning, followed by the original prefix.
4.  **Loop Trace**: Alternatively, perform a single right shift `k` times.

## Constraints
- Time Complexity: O(N) using slice/concat or O(K*N) using naive shifts.
- No advanced DSA algorithms (like the triple reverse trick).
- Basic DOM manipulation for input and results.
