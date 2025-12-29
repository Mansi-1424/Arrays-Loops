# Prime Code Security Scanner

## Problem Title
Prime Code Security Scanner System

## Problem Description
In secure digital systems, access codes must meet strict validation rules.
This project focuses on analyzing a list of numeric access codes and classifying
them as **secure** or **blocked** based on **prime number validation**.

Prime numbers are treated as secure codes because they are mathematically
robust and harder to predict, while non-prime numbers are considered insecure
and blocked.

The system provides:
- Real-time validation of user-entered codes
- Clear visual distinction between secure and blocked codes
- A dynamic popup notification when secure (prime) codes are detected

---

## Input
- A comma-separated list of positive integers
- Example format:
3, 4, 7, 10, 13



---

## Output
- **Secure Codes**: All prime numbers from the input
- **Blocked Codes**: All non-prime numbers from the input
- A popup notification appears when at least one secure code is found

---

## Demo (Logical Flow)
1. User enters comma-separated numeric codes
2. System parses and sanitizes the input
3. Each number is checked for prime validity
4. Results are displayed in two sections:
 - Secure (Prime Codes)
 - Blocked (Non-Prime Codes)
5. A popup confirms secure access when prime codes exist

---

## Code Structure Explanation
- **Input Handling**
- Reads user input
- Removes invalid or non-numeric values

- **Prime Validation Logic**
- Uses array-based iteration
- Checks divisibility for each number

- **UI Update Layer**
- Dynamically updates secure and blocked sections
- Applies visual feedback through CSS classes

- **Popup System**
- Triggered only when prime codes are detected
- Uses animations and transitions for smooth appearance

---

## Constraints
- Only positive integers greater than 1 are evaluated
- Input must be comma-separated
- Prime validation avoids traditional loops where possible
- No external JavaScript libraries are used
- UI responsiveness depends on CSS transitions and animations

---

## Applications
- Secure access control systems
- Educational tools for prime number concepts
- Cybersecurity-themed UI demonstrations
