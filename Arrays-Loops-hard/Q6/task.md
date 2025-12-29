## Maximum Balanced Subsequence Length Under Sum Constraint
## Problem Description

You are given a positive integer array arr and a positive integer k.
Your task is to determine the maximum possible length of a subsequence such that:

The sum of the selected elements is strictly less than k

The subsequence contains an equal number of odd and even elements

Since odd and even counts must be equal, the subsequence length must always be even

Return the maximum valid subsequence length.
If no such subsequence exists, return 0.

## Input

An integer array arr containing positive integers
A positive integer k representing the sum limit

## Output

A single integer representing the maximum valid subsequence length
Return 0 if no valid subsequence can be formed

## Example 1

**Input**:

arr = [1, 2, 3, 4, 10]
k = 15

**Output:

4


## Explanation:
We attempt the largest possible even subsequence length.

For L = 4, we need:

-2 odd numbers

-2 even numbers

**Selecting the smallest values:**

Odds → [1, 3] → sum = 4

Evens → [2, 4] → sum = 6

Total sum = 4 + 6 = 10 which is less than 15

So, a valid subsequence of length 4 exists.

## Example 2

**Input**:

arr = [1, 5, 8, 10, 20]
k = 18


**Output**:

2


## Explanation:

Try L = 4:

Odds → [1, 5] → sum = 6

Evens → [8, 10] → sum = 18

Total = 24 (not less than 18) → Invalid

Try L = 2:

Odd → 1

Even → 8

Total = 9 → Valid

The maximum valid subsequence length is 2.

## Key Observations

The subsequence does not need to be contiguous

Only even-length subsequences are allowed

Selecting smaller values first helps satisfy the sum constraint

If there are insufficient odd or even numbers, larger lengths are not possible

## Constraints

1 <= arr.length <= 2 × 10^5

1 <= arr[i] <= 10^9

1 <= k <= 10^12