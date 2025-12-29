# Unique Visitor Identification

## Problem Description
In a visitor log for a high-security facility, find the first person who visited only once during the entire day. This interactive tool helps identify external vendors or one-time guests versus regular staff who visit multiple times. The system allows dynamic building of visitor logs with real-time analysis and comprehensive statistics.



## Input
Interactive Visitor Management: Users can dynamically add and remove visitor names

Real-time Analysis: System analyzes the log as users build it

Example Log: ["Staff_A", "Guest_X", "Staff_A", "Guest_Y", "Guest_X"]

Output: "Guest_Y" (The first person with exactly one visit)

## Demo Code Structure
```javascript
function findFirstUniqueVisitor(log) {
    // Variable to store the unique guest
    
    // Outer loop: Iterate through the log
        // Reset visit count for current guest
        // Inner loop: Check every other entry in the log
            // If entry matches current guest, increment count
            
        // If count === 1
            // Return current guest as the first unique visitor
            
    // Return "None" if all guests visited multiple times
}
```

## Logic & Approach

-To find the first unique element using basic loops:

**Iterate**: Use a main loop to pick guests one by one starting from the beginning

**Compare**: For each picked guest, run a second loop through the entire array

**Count**: Count how many times that guest's name appears

**Validate**: If the count after the second loop is exactly 1, you have found your first non-repeating element

**Exit**: Immediately return the result to ensure it is the first occurrence found



## Constraints
- Time Complexity: O(N^2) using nested loops.
- Space Complexity: O(1) additional space.
- No advanced data structures (like Maps or Sets).

## UI Design
- **Theme**: premium Indigo & Violet gradient aesthetic (`#6366f1` to `#8b5cf6`).
- **Layout**: Centered card-based layout with glassmorphism effects.
- **Visuals**:
    - **Background**: Deep slate with floating animated violet globes.
    - **Visualizer**: List of guests with the unique visitor highlighted and a distinct "Verified Unique" badge.
- **Typography**: 'Outfit' for headings and 'Inter' for body text.

## Responsive Behavior
Mobile-First Design: Optimized for all screen sizes

Flexible Grids: Adaptive statistics grid (1-4 columns)

Touch-Friendly Controls: Appropriately sized buttons and inputs

Scroll Optimization: Manageable scrolling areas with custom scrollbars