document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const scoresInput = document.getElementById('scores-input');
    const analyzeBtn = document.getElementById('analyze-btn');
    const resultContent = document.getElementById('result-content');
    const longestStreakElement = document.getElementById('longest-streak');
    const totalDaysElement = document.getElementById('total-days');
    const improvementCountElement = document.getElementById('improvement-count');
    const improvementPercentageElement = document.getElementById('improvement-percentage');
    
    // Chart instance
    let progressChart = null;
    
    // Example data
    const exampleData = [12, 14, 15, 10, 11, 12, 13];
    scoresInput.value = exampleData.join(', ');
    
    // Initialize with example data
    analyzeData(exampleData);
    
    // Event Listeners
    analyzeBtn.addEventListener('click', function() {
        const inputData = parseInput(scoresInput.value);
        if (inputData.length > 0) {
            analyzeData(inputData);
        } else {
            showError("Please enter valid numbers separated by commas.");
        }
    });
    
    // Parse input string to array of numbers
    function parseInput(inputString) {
        // Remove any extra spaces and split by commas
        return inputString.split(',')
            .map(item => parseFloat(item.trim()))
            .filter(item => !isNaN(item) && item >= 0);
    }
    
    // Analyze the data and find the longest streak of improvement
    function analyzeData(data) {
        if (data.length === 0) {
            showError("No valid data to analyze.");
            return;
        }
        
        // Calculate longest improvement streak
        const streakInfo = findLongestImprovementStreak(data);
        
        // Calculate statistics
        const totalDays = data.length;
        const improvementCount = streakInfo.improvementDays;
        const improvementPercentage = Math.round((improvementCount / totalDays) * 100);
        
        // Update UI with results
        updateResultDisplay(streakInfo, data);
        updateStatistics(totalDays, improvementCount, improvementPercentage, streakInfo.longestStreak);
        createProgressChart(data, streakInfo.longestStreakIndices);
    }
    
    // Find the longest streak of improvement (consecutive days with increasing scores)
    function findLongestImprovementStreak(data) {
        if (data.length < 2) {
            return {
                longestStreak: 0,
                longestStreakIndices: [],
                improvementDays: 0
            };
        }
        
        let currentStreak = 1; // At least one day counts as start of streak
        let maxStreak = 1;
        let currentStart = 0;
        let maxStart = 0;
        let maxEnd = 0;
        let improvementDays = 0;
        
        // Track all improvement days for statistics
        const improvementIndices = [];
        
        for (let i = 1; i < data.length; i++) {
            if (data[i] > data[i - 1]) {
                // Improvement from previous day
                improvementDays++;
                improvementIndices.push(i);
                
                if (currentStreak === 1) {
                    // Start of a new streak
                    currentStart = i - 1;
                }
                currentStreak++;
                
                // Update max streak if current is longer
                if (currentStreak > maxStreak) {
                    maxStreak = currentStreak;
                    maxStart = currentStart;
                    maxEnd = i;
                }
            } else {
                // No improvement, reset streak
                currentStreak = 1;
            }
        }
        
        // Get the indices of the longest streak
        const longestStreakIndices = [];
        if (maxStreak > 1) {
            for (let i = maxStart; i <= maxEnd; i++) {
                longestStreakIndices.push(i);
            }
        }
        
        return {
            longestStreak: maxStreak,
            longestStreakIndices: longestStreakIndices,
            streakStartIndex: maxStart,
            streakEndIndex: maxEnd,
            improvementDays: improvementDays,
            improvementIndices: improvementIndices
        };
    }
    
    // Update the result display with streak information
    function updateResultDisplay(streakInfo, data) {
        const { longestStreak, longestStreakIndices, streakStartIndex, streakEndIndex } = streakInfo;
        
        let resultHTML = '';
        
        if (longestStreak > 1) {
            // We have a streak
            resultHTML = `
                <div class="result-details">
                    <div class="streak-info">
                        <h3 class="streak-title"><i class="fas fa-trophy"></i> Longest Improvement Streak Found!</h3>
                        <div class="streak-value">${longestStreak} days</div>
                        <div class="streak-days">Days ${streakStartIndex + 1} to ${streakEndIndex + 1}</div>
                        
                        <div class="streak-sequence">
                            <h4><i class="fas fa-list-ol"></i> Streak Sequence:</h4>
                            <div class="sequence-items">
            `;
            
            // Add sequence items
            longestStreakIndices.forEach(index => {
                const dayNumber = index + 1;
                const score = data[index];
                const isImprovement = index > streakStartIndex && score > data[index - 1];
                
                resultHTML += `
                    <div class="sequence-item ${isImprovement ? 'improvement' : ''}">
                        <i class="fas ${isImprovement ? 'fa-arrow-up' : 'fa-play'}"></i>
                        <span>Day ${dayNumber}: ${score}</span>
                    </div>
                `;
            });
            
            resultHTML += `
                            </div>
                        </div>
                    </div>
                    <div class="streak-explanation">
                        <p><i class="fas fa-info-circle"></i> This streak represents the longest consecutive period where daily performance scores showed continuous improvement.</p>
                    </div>
                </div>
            `;
        } else {
            // No streak found
            resultHTML = `
                <div class="result-details">
                    <div class="streak-info">
                        <h3 class="streak-title"><i class="fas fa-exclamation-triangle"></i> No Improvement Streak Found</h3>
                        <div class="streak-value" style="color: var(--warning-color);">0 days</div>
                        <div class="streak-days">No consecutive days with improving scores were found.</div>
                    </div>
                    <div class="streak-explanation">
                        <p><i class="fas fa-info-circle"></i> An improvement streak requires at least 2 consecutive days with increasing scores.</p>
                    </div>
                </div>
            `;
        }
        
        resultContent.innerHTML = resultHTML;
    }
    
    // Update statistics cards
    function updateStatistics(totalDays, improvementCount, improvementPercentage, longestStreak) {
        totalDaysElement.textContent = totalDays;
        improvementCountElement.textContent = improvementCount;
        improvementPercentageElement.textContent = `${improvementPercentage}%`;
        longestStreakElement.textContent = longestStreak;
    }
    
    // Create progress chart
    function createProgressChart(data, streakIndices) {
        const ctx = document.getElementById('progress-chart').getContext('2d');
        
        // Destroy previous chart if exists
        if (progressChart) {
            progressChart.destroy();
        }
        
        // Prepare data for chart
        const labels = data.map((_, index) => `Day ${index + 1}`);
        const isInStreak = data.map((_, index) => streakIndices.includes(index));
        
        // Create gradient for line
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(79, 70, 229, 0.8)');
        gradient.addColorStop(1, 'rgba(79, 70, 229, 0.1)');
        
        // Create chart
        progressChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Performance Score',
                        data: data,
                        borderColor: 'rgb(79, 70, 229)',
                        backgroundColor: gradient,
                        borderWidth: 3,
                        fill: true,
                        tension: 0.3,
                        pointBackgroundColor: data.map((_, index) => 
                            isInStreak[index] ? 'rgb(16, 185, 129)' : 'rgb(79, 70, 229)'
                        ),
                        pointBorderColor: 'rgb(241, 245, 249)',
                        pointBorderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 8
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: 'rgb(148, 163, 184)',
                            font: {
                                size: 14
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        titleColor: 'rgb(241, 245, 249)',
                        bodyColor: 'rgb(241, 245, 249)',
                        borderColor: 'rgb(79, 70, 229)',
                        borderWidth: 1,
                        callbacks: {
                            label: function(context) {
                                const dayIndex = context.dataIndex;
                                const isStreakDay = isInStreak[dayIndex];
                                const streakText = isStreakDay ? ' (Improvement Streak)' : '';
                                return `Score: ${context.parsed.y}${streakText}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        },
                        ticks: {
                            color: 'rgb(148, 163, 184)'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(148, 163, 184, 0.1)'
                        },
                        ticks: {
                            color: 'rgb(148, 163, 184)'
                        }
                    }
                }
            }
        });
    }
    
    // Show error message
    function showError(message) {
        resultContent.innerHTML = `
            <div class="result-details">
                <div class="streak-info" style="border-left-color: var(--danger-color);">
                    <h3 class="streak-title"><i class="fas fa-exclamation-circle"></i> Error</h3>
                    <div class="streak-days">${message}</div>
                </div>
            </div>
        `;
        
        // Reset statistics
        totalDaysElement.textContent = '0';
        improvementCountElement.textContent = '0';
        improvementPercentageElement.textContent = '0%';
        longestStreakElement.textContent = '0';
        
        // Clear chart
        if (progressChart) {
            progressChart.destroy();
            progressChart = null;
        }
    }
    
    // Handle Enter key in input
    scoresInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            analyzeBtn.click();
        }
    });
});