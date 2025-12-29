# Find first matching element

## Problem Description
Find the first element greater than 2.

## Input
An array of numbers.
Example: `arr = [1, 2, 3, 4, 5];`

## Demo Structure
- **Array Display**: Visual list of items.
- **Controls**: A "Find first > 2" button.
- **Output**: The found element or a "Not Found" message.

## Explanation
The `find()` method returns the first element in the provided array that satisfies the provided testing function. If no values satisfy the testing function, `undefined` is returned.

## Constraints
- Returns `undefined` if no element matches.

## Solution
```javascript
const found = arr.find(x => x > 2);
```
