# Sort array in ascending order

## Problem Description
Sort an array of numbers in ascending order.

## Input
An array of numbers.
Example: `arr = [40, 100, 1, 5, 25];`

## Demo Structure
- **Array Display**: Visual list of items (possibly unsorted).
- **Controls**: A "Sort Ascending" button.
- **Output**: The sorted array.

## Explanation
The `sort()` method sorts the elements of an array in place and returns the reference to the same array.  
To sort numbers numerically (instead of as strings), a compare function `(a, b) => a - b` must be provided.

## Constraints
- Standard default sort is lexicographic (string-based) - watch out for `10` coming before `2`!
- The solution MUST use the compare function correctly.

## Solution
```javascript
arr.sort((a, b) => a - b);
```
