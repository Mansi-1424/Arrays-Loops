# Peak/Base Inventory Balancer (Rearrange Alternately)

## Problem Description
In warehouse logistics, heavy and light items often need to be arranged alternately on storage shelves to ensure optimal weight distribution and mechanical stability. This task requires taking an inventory of item weights and rearranging them in the sequence: Maximum weight, Minimum weight, Second maximum, Second minimum, and so on.

## Input
- An array of item weights or priority values.
- Example: `[10, 20, 30, 40, 50, 60]`
- Output: `[60, 10, 50, 20, 40, 30]`

## Demo Code Structure
```javascript
function balanceInventory(items) {
    // 1. Sort the items in ascending order
    
    // 2. Initialize pointers or indices for both ends
    
    // 3. Loop through the items and pick alternately
        // Extract the maximum available element
        // Extract the minimum available element
        
    // 4. Return the new balanced sequence
}
```

## Logic & Approach
To rearrange the array alternately using basic JavaScript:
1.  **Preparation**: Sort the array using `.sort((a,b) => a - b)` to easily identify the extremes.
2.  **Pointers**: Set one pointer at the beginning (`start = 0`) and one at the end (`end = length - 1`).
3.  **Iteration**: Use a loop that runs until the pointers meet.
4.  **Alternation**: In each step, push the element at `end` (max) and then the element at `start` (min) to a result array.
5.  **Clean up**: Increment `start` and decrement `end`. If they point to the same element (odd length), add it once.

## Constraints
- Time Complexity: O(N log N) due to sorting.
- Space Complexity: O(N) for the result array.
- No advanced mathematical index mapping logic.
- Basic DOM manipulation for result visualization.

## UI Design
- **Theme**: premium Gold & Black glassmorphism aesthetic (`#fbbf24` to `#0f172a`).
- **Layout**: Centered luxury card.
- **Visuals**:
    - **Background**: Midnight slate with floating animated gold globes.
    - **Visualizer**: Staggered cards showing the "Max" and "Min" badges for each pair.
- **Typography**: 'Outfit' for headings and 'Inter' for body text.
