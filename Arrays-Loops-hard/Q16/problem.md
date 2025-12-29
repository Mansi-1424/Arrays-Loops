# Payment Queue Cleaner – Zero Shifting UI Task

## Problem Description

You are designing a **Payment Processing Dashboard** for an organization that handles multiple transactions daily.

Some transactions may have an amount of **0** due to:
- Failed payments
- Cancelled orders
- Incomplete processing

The system should visually clean the transaction list by moving all
 **zero-value transactions to the end**, while keeping the **original order of valid transactions unchanged**.

This task focuses on **UI behavior and DOM manipulation**, not algorithmic optimization.

---

## Input

- A comma-separated list of transaction amounts entered by the user
- Example:
- 120, 0, 450, 0, 300


---

## Output

- A visually updated transaction queue
- Non-zero transaction values appear first (order preserved)
- Zero-value transactions appear at the end
- UI updates dynamically without page reload

---

## Example

### User Action
Enter: 120, 0, 450, 0, 300
Click "Clean Transactions"


### UI Output
120 450 300 0 0


---

## Functional Requirements

1. Accept user input through a text field
2. Validate numeric values
3. Separate zero and non-zero values
4. Preserve the original order of non-zero values
5. Update the UI dynamically using JavaScript
6. Display results in a visually clear format

---

## Constraints

- Use only basic JavaScript
- Use basic DOM manipulation
- No page refresh allowed
- Invalid values should be ignored safely
- Multiple clicks should reset the output correctly

---

## JavaScript Logic Description (UI-Based)

The JavaScript logic performs the following actions:
- Reads and parses user input
- Separates values into zero and non-zero groups
- Combines them into a final display order
- Dynamically creates UI elements to display the result

> Note:  
> This task does **not focus on algorithm complexity or optimization**.  
> The goal is to demonstrate **UI-driven logic and data presentation**.

---

## Learning Outcomes

- Understanding DOM manipulation
- Handling user input dynamically
- Preserving data order in UI updates
- Creating clean and responsive interfaces
- Applying logic to real-world UI scenarios




