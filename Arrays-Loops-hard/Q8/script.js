document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const solveBtn = document.getElementById('solveBtn');
    const resetBtn = document.getElementById('resetBtn');
    const addVisitorBtn = document.getElementById('addVisitorBtn');
    const clearLogBtn = document.getElementById('clearLogBtn');
    const resultSection = document.getElementById('resultSection');
    const resultText = document.getElementById('resultText');
    const visitorBadge = document.getElementById('visitorBadge');
    const visualizer = document.getElementById('visualizer');
    const visitorNameInput = document.getElementById('visitorName');
    const visitorLogContainer = document.getElementById('visitorLogContainer');
    const logCountElement = document.getElementById('logCount');
    const totalVisitorsElement = document.getElementById('totalVisitors');
    const uniqueVisitorsElement = document.getElementById('uniqueVisitors');
    const singleTimeVisitorsElement = document.getElementById('singleTimeVisitors');
    const mostFrequentElement = document.getElementById('mostFrequent');
    
    // Visitor log array
    let visitorLog = [];
    
    // Initialize with example data
    function initializeWithExample() {
        const exampleVisitors = ['Staff_A', 'Guest_X', 'Staff_A', 'Guest_Y', 'Guest_X'];
        exampleVisitors.forEach(visitor => {
            addVisitorToLog(visitor);
        });
        updateLogCount();
    }
    
    // Add visitor to log
    function addVisitorToLog(name) {
        if (!name || name.trim() === '') return;
        
        const trimmedName = name.trim();
        visitorLog.push(trimmedName);
        
        // Add to UI
        const visitorItem = document.createElement('div');
        visitorItem.className = 'visitor-item-log';
        visitorItem.innerHTML = `
            <span class="visitor-name">${trimmedName}</span>
            <button class="remove-btn" data-name="${trimmedName}">Remove</button>
        `;
        
        // Remove the empty state if present
        const emptyState = visitorLogContainer.querySelector('.empty-state');
        if (emptyState) {
            emptyState.remove();
        }
        
        visitorLogContainer.appendChild(visitorItem);
        
        // Add event listener to remove button
        visitorItem.querySelector('.remove-btn').addEventListener('click', (e) => {
            const nameToRemove = e.target.getAttribute('data-name');
            removeVisitorFromLog(nameToRemove);
        });
        
        // Reset input
        visitorNameInput.value = '';
        visitorNameInput.focus();
        
        // Update log count
        updateLogCount();
    }
    
    // Remove visitor from log
    function removeVisitorFromLog(name) {
        // Remove from array
        const index = visitorLog.indexOf(name);
        if (index > -1) {
            visitorLog.splice(index, 1);
        }
        
        // Remove from UI
        const visitorItems = document.querySelectorAll('.visitor-item-log');
        visitorItems.forEach(item => {
            const itemName = item.querySelector('.visitor-name').textContent;
            if (itemName === name) {
                item.remove();
            }
        });
        
        // If log is empty, show empty state
        if (visitorLog.length === 0) {
            visitorLogContainer.innerHTML = '<div class="empty-state"><i>No visitors added yet. Start by adding names above.</i></div>';
        }
        
        updateLogCount();
    }
    
    // Clear entire log
    function clearLog() {
        visitorLog = [];
        visitorLogContainer.innerHTML = '<div class="empty-state"><i>No visitors added yet. Start by adding names above.</i></div>';
        updateLogCount();
        hideResults();
    }
    
    // Update log count display
    function updateLogCount() {
        const count = visitorLog.length;
        logCountElement.textContent = `${count} ${count === 1 ? 'visitor' : 'visitors'}`;
    }
    
    // Hide results section
    function hideResults() {
        resultSection.style.display = 'none';
    }
    
    // Show results section
    function showResults() {
        resultSection.style.display = 'block';
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Analyze visitors
    function analyzeVisitors() {
        if (visitorLog.length === 0) {
            alert('Please add some visitors to analyze!');
            return;
        }
        
        const n = visitorLog.length;
        let firstUnique = null;
        let frequencyMap = {};
        let maxFrequency = 0;
        let maxFrequencyName = '';
        
        // Count frequency of each visitor
        for (let i = 0; i < n; i++) {
            const visitor = visitorLog[i];
            frequencyMap[visitor] = (frequencyMap[visitor] || 0) + 1;
            
            // Track most frequent
            if (frequencyMap[visitor] > maxFrequency) {
                maxFrequency = frequencyMap[visitor];
                maxFrequencyName = visitor;
            }
        }
        
        // Find first unique visitor (appears exactly once)
        for (let i = 0; i < n; i++) {
            const visitor = visitorLog[i];
            if (frequencyMap[visitor] === 1) {
                firstUnique = visitor;
                break;
            }
        }
        
        // Calculate statistics
        const totalVisitors = n;
        const uniqueVisitors = Object.keys(frequencyMap).length;
        const singleTimeVisitors = Object.values(frequencyMap).filter(count => count === 1).length;
        
        // Update statistics
        totalVisitorsElement.textContent = totalVisitors;
        uniqueVisitorsElement.textContent = uniqueVisitors;
        singleTimeVisitorsElement.textContent = singleTimeVisitors;
        mostFrequentElement.textContent = maxFrequencyName || 'None';
        
        // Update result text
        if (firstUnique !== null) {
            resultText.innerHTML = `The first one-time visitor is <span style="color: #a78bfa; font-weight: 700;">${firstUnique}</span>.`;
            visitorBadge.textContent = `Unique: ${firstUnique}`;
            visitorBadge.style.background = 'rgba(139, 92, 246, 0.2)';
        } else {
            resultText.textContent = 'All visitors in this log have repeated visits today. No unique visitors found.';
            visitorBadge.textContent = 'No Unique Visitors';
            visitorBadge.style.background = 'rgba(239, 68, 68, 0.2)';
        }
        
        // Render visualizer
        renderVisualizer(frequencyMap, firstUnique);
        
        // Show results
        showResults();
    }
    
    // Render visualizer
    function renderVisualizer(frequencyMap, firstUnique) {
        visualizer.innerHTML = '';
        
        // Sort visitors by frequency (ascending) for better visualization
        const sortedVisitors = Object.keys(frequencyMap).sort((a, b) => {
            return frequencyMap[a] - frequencyMap[b];
        });
        
        sortedVisitors.forEach((name, index) => {
            const frequency = frequencyMap[name];
            const isUnique = frequency === 1;
            const isFirstUnique = name === firstUnique;
            
            const item = document.createElement('div');
            item.className = 'visitor-item';
            
            if (isUnique) {
                item.classList.add('unique');
            }
            
            item.innerHTML = `
                <div class="visitor-info">
                    <span>${name}</span>
                    <span class="visitor-frequency">(${frequency} visit${frequency !== 1 ? 's' : ''})</span>
                </div>
                ${isFirstUnique ? '<span class="unique-tag">First Unique</span>' : 
                  isUnique ? '<span class="unique-tag">Unique</span>' : ''}
            `;
            
            item.style.animationDelay = `${index * 0.1}s`;
            visualizer.appendChild(item);
        });
    }
    
    // Reset analysis
    function resetAnalysis() {
        hideResults();
        visitorNameInput.focus();
    }
    
    // Event Listeners
    solveBtn.addEventListener('click', analyzeVisitors);
    
    resetBtn.addEventListener('click', resetAnalysis);
    
    addVisitorBtn.addEventListener('click', () => {
        addVisitorToLog(visitorNameInput.value);
    });
    
    clearLogBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all visitors?')) {
            clearLog();
        }
    });
    
    // Handle Enter key in visitor name input
    visitorNameInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            addVisitorToLog(visitorNameInput.value);
        }
    });
    
    // Initialize with example data
    initializeWithExample();
});