chessData();
const modeMap = {
  "blitz":        "live_blitz",
  "bullet":       "live_bullet",
  "rapid":        "live_rapid",
  "daily":        "daily",
  "daily960":     "daily960",
  "puzzlerush":   "rush",
  "puzzlebattle": "battle",
  "lessons":      "tactics"
};

gameMode = "daily";

document.querySelectorAll('.theme-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.theme-btn')
      .forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const key = btn.textContent.trim().toLowerCase().replace(/\s+/g, '');
    gameMode = modeMap[key] || key;
    console.log(gameMode); 
    chessData();
  });
});

async function chessData() {
    try { 
        
        const response = await fetch(`https://api.chess.com/pub/leaderboards`);

        if (!response.ok) {
            throw new Error("Could not fetch resource");
        }

        const data = await response.json();
        const tableBody = document.getElementById("tableBody");
        tableBody.innerHTML = "Loading...";
        tableBody.innerHTML = "";

        for (const player of data[gameMode]) {

            const playerName = player.name || "Unknown";
            const playerUser = player.username;
            const playerScore = player.score;

            const secondResponse = await fetch(player.country);
            const secondData = await secondResponse.json();
            const playerCountry = secondData.name;

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${playerName}</td>
                <td>${playerUser}</td>
                <td>${playerCountry}</td>
                <td>${playerScore}</td>
            `;

            tableBody.appendChild(row);
        }

    } catch (error) {
        console.error(error);
    }
}