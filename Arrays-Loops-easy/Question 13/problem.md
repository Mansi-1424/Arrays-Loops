# Iterate array using forEach

## Problem Description
Use forEach to log each element of an array.

## Input
An array of elements.
Example: `arr = ["Apple", "Banana", "Cherry"];`

## Demo Structure
- **Array Display**: Visual list of items.
- **Controls**: A "Log Elements" button.
- **Output**: A "Console" area showing each logged item on a new line.

## Explanation
The `forEach()` method executes a provided function once for each array element. It is commonly used for side effects, such as logging to the console or updating a database, rather than transforming the array.
It does not return a new array (returns `undefined`).

## Constraints
- Does not mutate the array itself (unless logic inside `forEach` explicitly does so).
- Not chainable like `map` or `filter`.

## Solution
```javascript
arr.forEach(item => console.log(item));
```
