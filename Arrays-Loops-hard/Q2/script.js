// script.js
document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const revenueInput = document.getElementById('revenue-input');
    const analyzeBtn = document.getElementById('analyze-btn');
    const revenueGraph = document.getElementById('revenue-graph');
    const dayLabelsContainer = document.querySelector('.day-labels');
    const totalProfitElement = document.getElementById('total-profit');
    const avgProfitElement = document.getElementById('avg-profit');
    const currentStreakElement = document.getElementById('current-streak');
    const longestStreakElement = document.getElementById('longest-streak');
    const streakDetailsElement = document.getElementById('streak-details');
    
    // Initial data from the image
    const initialData = [200, 300, 200, 100, 400, 10, 800, 800, 200];
    
    // Initialize with the initial data
    function initializeApp() {
        revenueInput.value = initialData.join(',');
        analyzeRevenue();
    }
    
    // Parse input string to array of numbers
    function parseInput(inputString) {
        return inputString.split(',')
            .map(item => parseFloat(item.trim()))
            .filter(item => !isNaN(item));
    }
    
    // Calculate statistics from revenue data
    function calculateStats(data) {
        const total = data.reduce((sum, value) => sum + value, 0);
        const average = total / data.length;
        
        // Calculate streaks (profitable days)
        let currentStreak = 0;
        let longestStreak = 0;
        let tempStreak = 0;
        let streakStart = 0;
        let longestStreakStart = 0;
        let longestStreakEnd = 0;
        
        for (let i = 0; i < data.length; i++) {
            if (data[i] >= 0) {
                tempStreak++;
                if (tempStreak === 1) {
                    streakStart = i + 1; // 1-based day index
                }
                
                if (tempStreak > longestStreak) {
                    longestStreak = tempStreak;
                    longestStreakStart = streakStart;
                    longestStreakEnd = i + 1;
                }
            } else {
                tempStreak = 0;
            }
            
            // Current streak is from the end
            if (i === data.length - 1) {
                currentStreak = tempStreak;
            }
        }
        
        return {
            total,
            average,
            currentStreak,
            longestStreak,
            longestStreakStart,
            longestStreakEnd
        };
    }
    
    // Create bar for the graph
    function createBar(value, index) {
        const bar = document.createElement('div');
        bar.className = `bar ${value >= 0 ? 'bar-profit' : 'bar-loss'}`;
        
        // Calculate bar height (max height is 100%, we'll cap at 800 for scaling)
        const maxValue = 800;
        const heightPercent = Math.min(Math.abs(value) / maxValue * 100, 100);
        bar.style.height = `${heightPercent}%`;
        
        // Add value label on top
        const valueLabel = document.createElement('div');
        valueLabel.className = 'bar-value';
        valueLabel.textContent = `₹${value}`;
        bar.appendChild(valueLabel);
        
        // Add day label at bottom
        const dayLabel = document.createElement('div');
        dayLabel.className = 'bar-label';
        dayLabel.textContent = `Day ${index + 1}`;
        bar.appendChild(dayLabel);
        
        return bar;
    }
    
    // Create day labels for x-axis
    function createDayLabels(count) {
        dayLabelsContainer.innerHTML = '';
        
        for (let i = 1; i <= count; i++) {
            const dayLabel = document.createElement('div');
            dayLabel.className = 'day-label';
            dayLabel.textContent = `Day ${i}`;
            dayLabelsContainer.appendChild(dayLabel);
        }
    }
    
    // Update statistics display
    function updateStatsDisplay(stats) {
        totalProfitElement.textContent = `₹${stats.total.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
        avgProfitElement.textContent = `₹${stats.average.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        currentStreakElement.textContent = `${stats.currentStreak} day${stats.currentStreak !== 1 ? 's' : ''}`;
        longestStreakElement.textContent = `${stats.longestStreak} day${stats.longestStreak !== 1 ? 's' : ''}`;
        
        // Update streak details
        if (stats.longestStreak > 0) {
            streakDetailsElement.textContent = `The longest profitable streak was ${stats.longestStreak} days (Days ${stats.longestStreakStart}-${stats.longestStreakEnd}). Current streak is ${stats.currentStreak} profitable day${stats.currentStreak !== 1 ? 's' : ''}.`;
        } else {
            streakDetailsElement.textContent = 'No profitable streaks found in the data.';
        }
    }
    
    // Main function to analyze revenue and update UI
    function analyzeRevenue() {
        // Get and parse input data
        const inputData = parseInput(revenueInput.value);
        
        // Validate input
        if (inputData.length === 0) {
            alert('Please enter valid numbers separated by commas.');
            return;
        }
        
        // Clear previous graph
        revenueGraph.innerHTML = '';
        
        // Create bars for each data point
        inputData.forEach((value, index) => {
            const bar = createBar(value, index);
            revenueGraph.appendChild(bar);
        });
        
        // Create day labels
        createDayLabels(inputData.length);
        
        // Calculate statistics
        const stats = calculateStats(inputData);
        
        // Update statistics display
        updateStatsDisplay(stats);
    }
    
    // Event listeners
    analyzeBtn.addEventListener('click', analyzeRevenue);
    
    // Allow Enter key to trigger analysis
    revenueInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            analyzeRevenue();
        }
    });
    
    // Initialize the app with the example data
    initializeApp();
});