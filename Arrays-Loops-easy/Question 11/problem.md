# Filter even numbers

## Problem Description
Filter even numbers from an array.

## Input
An array of numbers.
Example: `arr = [1, 2, 3, 4, 5, 6];`

## Demo Structure
- **Array Display**: Visual list of items.
- **Controls**: A "Filter Evens" button.
- **Output**: The filtered array containing only even numbers.

## Explanation
The `filter()` method creates a shallow copy of a portion of a given array, filtered down to just the elements from the given array that pass the test implemented by the provided function.
To check for even numbers, we use the modulo operator: `x % 2 === 0`.

## Constraints
- Returns empty array if no matches.

## Solution
```javascript
const evens = arr.filter(x => x % 2 === 0);
```
