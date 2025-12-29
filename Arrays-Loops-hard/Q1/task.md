# Fitness Progress Analyzer

A dark-themed web application that analyzes daily fitness performance scores to identify the longest streak of continuous improvement.

## Features

- **Streak Detection**: Automatically identifies the longest consecutive period of daily improvement
- **Visual Analytics**: Interactive chart with streak highlighting
- **Performance Statistics**: Key metrics including improvement rate and streak duration
- **Dark Mode Interface**: Modern dark theme with gradient accents
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Analysis**: Instant feedback when entering new data

## How to Use

1. Open `index.html` in any modern web browser
2. Enter your daily performance scores in the input field (comma-separated)
   - Example: `12,14,15,10,11,12,13`
3. Click "Analyze Progress" or press Enter
4. View your results:
   - Longest improvement streak (in days)
   - Progress visualization chart
   - Performance statistics
   - Detailed streak sequence

## Example Input

- `12,14,15,10,11,12,13` - Finds a 3-day streak (Days 5-7)
- `5,7,8,9,6,7,8,9,10` - Finds a 4-day streak (Days 6-9)
- `100,95,98,102,105,103` - Finds a 2-day streak (Days 3-4)

## How It Works

The algorithm scans through the performance scores and identifies consecutive days where each day's score is higher than the previous day's score. The longest such sequence is reported as the "improvement streak."

### Algorithm:
1. Start with the first day's score
2. Compare each subsequent day's score with the previous day
3. If the score increases, continue the streak
4. If the score decreases or stays the same, end the current streak
5. Track the longest streak found
6. Display the streak details and visualization




