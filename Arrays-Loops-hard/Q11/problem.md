# Find Missing and Repeating Numbers

## Problem Description
You are given a list of $N$ numbers. In this list, all numbers from $1$ to $N$ should appear exactly once. However, due to a data error, one number is missing and another number appears twice (repeating). Your task is to find and display these two numbers.

## Input
- An array of integers containing $N$ elements.
- The values are between $1$ and $N$.

## Demo Structure
```javascript
// Function Structure
function findNumbers(arr) {
    // 1. Initialize a frequency counter
    // 2. Loop through the input array to count occurrences
    // 3. Loop from 1 to N to find the missing and repeating numbers
    // 4. Return or display the result
}

// UI Interaction
// - Input field for comma-separated numbers
// - Button to trigger the search
// - Animated display for Missing and Repeating numbers
```

## Explanation
The solution uses basic loops to track how many times each number appears. By comparing these counts against the expected numbers (1 to $N$), we can identify the number that didn't appear at all (Missing) and the one that appeared more than once (Repeating).

## Constraints
- $N \ge 2$
- Exactly one number is missing.
- Exactly one number is repeating.
- No advanced DSA algorithms (XOR, Math Formulas) - Pure logic loops.
