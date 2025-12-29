# Budget Monitor

## Problem Title
Budget Checker with Animated Feedback Popup

## Problem Description
The goal of this project is to build a simple budget-checking application that compares user expenses against a predefined budget.
The application calculates the total expenses, determines whether the budget is exceeded or not, and provides visual feedback using animated popups.

The popup system enhances user experience by clearly indicating:
- Budget exceeded (warning state)
- Budget within limit (success state)

The UI is designed with a modern glassmorphism style and smooth animations.

---

## Input
1. A comma-separated list of expenses (numbers).
2. A single numeric value representing the total budget.

---

## Explanation
1. User enters expense values and a budget.
2. Expenses are converted into numbers and summed.
3. The total is compared against the budget:
   - If total > budget → Budget Exceeded popup appears.
   - If total ≤ budget → Success popup appears.
4. Results are displayed both inline and inside a popup.
5. Popups use animations and blur effects for better UX.

---

## Constraints
- Expense values must be non-negative numbers.
- Budget must be a valid number.
- Empty or invalid inputs should be handled gracefully.
- UI styling must not interfere with core logic.
- Popup styles should be added without modifying existing CSS.
