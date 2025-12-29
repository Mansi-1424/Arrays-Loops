# Target Budget Subarray (Subarray Sum)

## Problem Description
In financial auditing, you often need to find a specific sequence of consecutive transactions that add up to a targeted budget amount. This helps in reconciling accounts or identifying specific spending blocks. Given a list of daily expenses and a target sum, find the first contiguous range of days that matches the total.

## Input
- An array of expense amounts.
- A target sum.
- Example: `[1, 4, 20, 3, 10, 5]` and target `33`
- Output: `[20, 3, 10]` (Indices 2 to 4)

## Demo Code Structure
```javascript
function findBudgetPeriod(expenses, target) {
    // Outer loop: Iterate through each possible starting day
        // Initialize currentSum for the window
        // Inner loop: Extend the range day by day
            // Add current day's expense to sum
            
            // If currentSum matches target
                // Return range (start and end indices)
                
            // If currentSum exceeds target (optional optimization)
                // Stop inner loop
                
    // Return "No matching period found"
}
```

## Logic & Approach
To identify the matching subarray using basic JavaScript logic:
1.  **Iterate**: Use a primary loop to set the `start` index of the potential range.
2.  **Summation**: For each `start`, use a second loop to add subsequent elements one by one.
3.  **Check**: After adding each element, compare the `currentSum` with the `target`.
4.  **Validate**: If `currentSum === target`, store the start and end positions.
5.  **Exit**: Return the result immediately once the first match is found.

## Constraints
- Time Complexity: O(N^2) using naive nested loops.
- Space Complexity: O(1) additional storage.
- No advanced DSA (like Sliding Window with HashMaps or Prefix Sum logic).
- Basic DOM manipulation for result highlighting.

## UI Design
- **Theme**: premium Cyan & Blue gradient aesthetic (`#06b6d4` to `#3b82f6`).
- **Layout**: Centered glassmorphism card.
- **Visuals**:
    - **Background**: Deep slate with floating animated cyan globes.
    - **Visualizer**: A row of interactive transaction cards where the matching range is highlighted with a glow effect.
- **Typography**: 'Outfit' for headings and 'Inter' for body text.
