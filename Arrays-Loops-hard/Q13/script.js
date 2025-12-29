document.addEventListener('DOMContentLoaded', () => {
    const hubRangesInput = document.getElementById('hubRanges');
    const optimizeBtn = document.getElementById('optimizeBtn');
    const randomizeBtn = document.getElementById('randomizeBtn');
    const hubList = document.getElementById('hubList');
    const jumpCountDisplay = document.getElementById('jumpCount');
    const pathInfo = document.getElementById('pathInfo');

    const optimize = () => {
        const input = hubRangesInput.value;
        const nums = input.split(/[ ,]+/).map(s => s.trim()).filter(s => s !== "").map(Number);

        if (nums.length === 0 || nums.some(isNaN)) {
            pathInfo.textContent = "Please enter a valid sequence of hub delivery ranges.";
            jumpCountDisplay.textContent = "0";
            return;
        }

        renderHubs(nums);
        const { jumps, path } = calculateMinJumps(nums);

        if (jumps === -1) {
            jumpCountDisplay.textContent = "∞";
            pathInfo.innerHTML = "Hub <span style='color: #ef4444; font-weight: bold;'>unreachable</span>. The final delivery hub cannot be reached.";
        } else {
            jumpCountDisplay.textContent = jumps;
            highlightPath(path);
            pathInfo.innerHTML = `Minimum of <strong>${jumps} jumps</strong> detected. Route: ${path.join(' → ')}`;
        }
    };

    const calculateMinJumps = (nums) => {
        if (nums.length <= 1) return { jumps: 0, path: [0] };

        // If the first element is 0 and there are more elements, unreachable
        if (nums[0] === 0) return { jumps: -1, path: [] };

        let jumps = 0;
        let currentEnd = 0;
        let farthest = 0;
        let path = [0]; // Store the hubs chosen for jumps
        let nextHub = 0;

        for (let i = 0; i < nums.length - 1; i++) {
            if (i + nums[i] > farthest) {
                farthest = i + nums[i];
                nextHub = i; // This logic for path tracking is slightly complex in O(N)
                // For visualization simplicity, we'll store the furthest reachable point at swap
            }

            if (i === currentEnd) {
                jumps++;
                currentEnd = farthest;
                path.push(nextHub); // Add the hub that gave us the most reach

                if (currentEnd >= nums.length - 1) {
                    // If we can already reach the end, add the last index and stop
                    if (path[path.length - 1] !== nums.length - 1) {
                        path.push(nums.length - 1);
                    }
                    break;
                }
            }

            // If we can't move further and haven't reached the end
            if (i >= farthest) return { jumps: -1, path: [] };
        }

        // Refine path: The greedy swap logic above might add redundant steps 
        // for simple visualization, let's just show the jump points.
        // Re-calculating path for better accuracy in display
        const accuratePath = getAccuratePath(nums);
        return { jumps, path: accuratePath };
    };

    const getAccuratePath = (nums) => {
        if (nums.length <= 1) return [0];
        let path = [0];
        let i = 0;
        while (i < nums.length - 1) {
            let maxRange = 0;
            let nextI = i;

            // Look ahead to find the best next hub
            for (let j = 1; j <= nums[i]; j++) {
                if (i + j >= nums.length - 1) {
                    path.push(nums.length - 1);
                    return path;
                }
                if (i + j + nums[i + j] > maxRange) {
                    maxRange = i + j + nums[i + j];
                    nextI = i + j;
                }
            }
            if (nextI === i) return []; // Stuck
            i = nextI;
            path.push(i);
        }
        return path;
    };

    const renderHubs = (nums) => {
        hubList.innerHTML = '';
        nums.forEach((range, idx) => {
            const hub = document.createElement('div');
            hub.className = 'hub';
            hub.id = `hub-${idx}`;
            hub.innerHTML = `
                <span class="index">${idx}</span>
                <span class="range">${range}</span>
            `;
            hubList.appendChild(hub);
        });
    };

    const highlightPath = (path) => {
        path.forEach((index, i) => {
            const hub = document.getElementById(`hub-${index}`);
            if (hub) {
                hub.classList.add('selected');
                if (i < path.length - 1) {
                    hub.classList.add('path-segment');
                }
            }
        });
    };

    const randomize = () => {
        const length = 8;
        const randomArr = Array.from({ length }, () => Math.floor(Math.random() * 4));
        hubRangesInput.value = randomArr.join(', ');
        optimize();
    };

    optimizeBtn.addEventListener('click', optimize);
    randomizeBtn.addEventListener('click', randomize);

    // Initial run
    optimize();
});
