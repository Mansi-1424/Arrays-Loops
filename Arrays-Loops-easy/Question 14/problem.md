# Iterate array using for loop

## Problem Description
Loop through an array using a for loop and print each element.

## Input
An array of elements.
Example: `arr = ["One", "Two", "Three"];`

## Demo Structure
- **Array Display**: Visual list of items.
- **Controls**: A "Run For Loop" button.
- **Output**: A "Console" area showing each logged item on a new line.

## Explanation
A `for` loop repeats until a specified condition evaluates to false. It typically consists of three optional expressions: initialization, condition, and final-expression.
Standard array iteration: `for (let i = 0; i < arr.length; i++)`.

## Constraints
- Access elements using `arr[i]`.
- Be careful with loop bounds (0 to length-1).

## Solution
```javascript
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
```
