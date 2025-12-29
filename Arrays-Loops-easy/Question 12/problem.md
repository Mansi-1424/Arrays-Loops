# Transform array using map

## Problem Description
Double each element in an array using map.

## Input
An array of numbers.
Example: `arr = [1, 2, 3, 4, 5];`

## Demo Structure
- **Array Display**: Visual list of items.
- **Controls**: A "Double Elements" button.
- **Output**: The new array with doubled values.

## Explanation
The `map()` method creates a new array populated with the results of calling a provided function on every element in the calling array.
To double the values, we multiply each element by 2: `x * 2`.

## Constraints
- Returns a new array of the same length.

## Solution
```javascript
const result = arr.map(x => x * 2);
```
