document.addEventListener("DOMContentLoaded", () => {

    const visualizer = document.getElementById("visualizer");
    const resultSection = document.getElementById("resultSection");
    const resultText = document.getElementById("resultText");
    const majorityBadge = document.getElementById("majorityBadge");

    const votes = { A: 0, B: 0, C: 0, D: 0 };
    let totalVotes = 0;
    let resultDeclared = false;

    bindVote("voteA", "A");
    bindVote("voteB", "B");
    bindVote("voteC", "C");
    bindVote("voteD", "D");

    const declareBtn = document.getElementById("declareResult");
    if (declareBtn) {
        declareBtn.addEventListener("click", declareWinner);
    }

    function bindVote(btnId, candidate) {
        const btn = document.getElementById(btnId);
        if (!btn) return;

        btn.addEventListener("click", () => {
            if (resultDeclared) return;

            votes[candidate]++;
            totalVotes++;
            renderVotes();
        });
    }

    function declareWinner() {
        if (totalVotes === 0) {
            alert("No votes cast yet!");
            return;
        }

        resultDeclared = true;

        let winner = null;
        let maxVotes = 0;

        for (let c in votes) {
            if (votes[c] > maxVotes) {
                maxVotes = votes[c];
                winner = c;
            }
        }

        resultSection.style.display = "block";

        if (maxVotes > totalVotes / 2) {
            majorityBadge.textContent = `Winner: Candidate ${winner}`;
            resultText.innerHTML = `Candidate <b>${winner}</b> won with majority.`;
            alert(`🏆 Candidate ${winner} wins the election!`);
        } else {
            majorityBadge.textContent = "Winner: None";
            resultText.textContent = "No candidate crossed 50% votes.";
            alert("❌ No majority winner.");
        }
    }

    function renderVotes() {
        let html = "";

        for (let c in votes) {
            const percent = totalVotes
                ? (votes[c] / totalVotes) * 100
                : 0;

            html += `
                <div class="vote-bar-container">
                    <div class="vote-label">
                        <span>Candidate ${c}</span>
                        <span>${votes[c]} votes (${percent.toFixed(1)}%)</span>
                    </div>
                    <div class="vote-bar-bg">
                        <div class="vote-bar-fill" style="width:${percent}%"></div>
                    </div>
                </div>
            `;
        }

        visualizer.innerHTML = html;
    }

});
