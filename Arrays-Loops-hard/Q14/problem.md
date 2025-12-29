# EcoCoin Price Viewer 

## Problem Description

You are building a 
**price visualization tool** for a sustainable digital currency called **EcoCoin**.  
The application allows users to input daily price values and visually explore price movement over time.

This project focuses on:
- User input handling
- UI updates using JavaScript
- Visual highlighting of selected values

## Input

- A comma-separated list of daily EcoCoin prices
- Example:
7, 1, 5, 3, 6, 4

- User clicks the **Analyze** button

---

## Output

- Displays the total number of price entries
- Shows a visual price chart
- Highlights user-selected Buy and Sell points
- UI updates dynamically without page refresh

---

## Example

### Example 1

**User Action**
Enter prices: 7, 1, 5, 3, 6, 4
Click Analyze


**UI Output**
Prices Loaded: 6 days
Selected Buy Day: Day 2
Selected Sell Day: Day 5



(Values are user-selected or visually emphasized — not algorithmically calculated)

---

## Constraints (UI-Focused)

- Input must be numeric
- UI should handle long input strings smoothly
- Page must not reload on button click
- Invalid values should be ignored safely
- Visualization must resize dynamically

---

## JavaScript Logic Description 

The JavaScript file performs 

**UI-driven logic only**:

1. Reads user input from a text field
2. Splits comma-separated values into an array
3. Filters invalid or empty entries
4. Dynamically generates visual bars for each price
5. Allows manual highlighting of Buy and Sell days
6. Updates result text without performing calculations

> Note:  
> No minimum tracking, no profit computation, no one-pass or optimized logic is used.

---

## Functional Requirements

1. Accept price input as text
2. Display each price as a bar in the UI
3. Allow user interaction with price bars
4. Highlight selected Buy and Sell bars visually
5. Update UI text dynamically
6. Keep the interface responsive

---

## Edge Cases

- Empty input → Show warning message
- Single price → Display bar without comparison
- Repeated values → All bars rendered equally
- Multiple button clicks → UI resets cleanly

---

## UI Description

- **Theme:** Premium *EcoCoin Glassmorphism Dashboard*
- **Color Palette:**
  - Cyan–Blue gradients (`#00f2fe → #4facfe`)
  - Soft Red accents for Sell selection
- **Typography:**
  - *Outfit* for headings
  - *Inter* for values and labels
- **Visuals:**
  - Dynamic bar chart representation
  - Click-based highlighting
  - Smooth transitions and hover effects
- **Backdrop:**
  - 15px blur
  - Semi-transparent glass containers

-

## Conclusion

This project demonstrates how **JavaScript can be used purely for UI interaction and visualization**, without relying on algorithmic or data-structure-based problem solving.  
It is suitable for 

