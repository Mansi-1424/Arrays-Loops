# Minimum Number of Jumps (Urban Courier Delivery)

## Problem Description
You are a lead dispatcher for **"SwiftDeliver,"** an urban courier service. You have a series of delivery hubs arranged in a straight line. Each hub has a specific number of dispatchers available, which represents the maximum number of hubs a courier can **"jump"** forward from that location. Your goal is to find the minimum number of jumps required to reach the final delivery hub at the end of the line.

---

## Input
- An array `nums` of size `n`, where `nums[i]` is the maximum jump distance from that position.
- Example: `[2, 3, 1, 1, 4]`

---

## Output
- The minimum number of jumps required to reach the last index.
- If it's impossible to reach the end, return `-1`.

---

## Examples

### Example 1
**User Action**
```
Enter prices: 2, 3, 1, 1, 4
Click Optimize Path
```
**Output**
```
Minimum Jumps: 2
Path: Hub 1 -> Hub 2 -> Hub 5
```

---

## Constraints (Important)
- Time Complexity: `O(N)`
- Space Complexity: `O(1)`
- `nums[i] >= 0`
- Optimization: The solution should use a greedy approach to find the farthest reachable point at each step.

---

## Functional Requirements
1. Create a function that calculates the minimum jumps.
2. Maintain `farthest` point reachable and `currentEnd` of the current jump.
3. Increment the jump count when the current index reaches `currentEnd`.
4. Update results dynamically without page refresh.
5. Provide a visual representation of the hubs and the jumps.

---

## Edge Cases
- Array length of 1 (Already at the destination, return 0).
- Elements with value 0 (May lead to stuck positions).
- Destination is unreachable (Return -1).

---

## Time & Space Complexity
- **Time Complexity:** `O(N)` (Single pass through the array)
- **Space Complexity:** `O(1)` (Constant extra space)

---

## UI Description
- **Theme:** Clean and professional "Courier Optimizer" interface.
- **Color Palette:** Indigo primary accent (`#4f46e5`) with Emerald success indicators (`#10b981`).
- **Typography:** 'Inter' for body text and 'Roboto Mono' for array/index technical displays.
- **Layout:** A centered main card with smooth box shadows and rounded corners.
- **Visuals:** Interactive hub tiles that highlight the selected jump path with a slide-up animation for the results.
