# Convert Array to String

## Problem Description
Write a JavaScript program to join all elements of the following array into a string.

## Input
An array of strings or numbers.
Example: `myColor = ["Red", "Green", "White", "Black"];`

## Demo Structure
- **Add Item**: Input to add items.
- **Convert**: Button to join array elements into a string.
- **Output**: The resulting comma-separated string.

## Explanation
The task is to take a list of items (an array) and combine them into a single sequence of characters (a string), typically separated by commas or another delimiter. In JavaScript, this is commonly done using the `toString()` method or `join()` method.

## Solution
```javascript
myColor.join(',');
// or
myColor.toString();
```
