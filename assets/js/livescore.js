document.addEventListener("DOMContentLoaded", () => {
  const liveScoreContainer = document.getElementById("live-scores");

  fetch("https://www.scorebat.com/video-api/v3/")
    .then((response) => response.json())
    .then((data) => {
      const matches = data.response.slice(0, 10);
      liveScoreContainer.innerHTML = "";

      matches.forEach((match) => {
        const matchCard = document.createElement("div");
        matchCard.classList.add("match-card");
        matchCard.innerHTML = `
          <h3>${match.title}</h3>
          <p><strong>Competition:</strong> ${match.competition}</p>
          <p><strong>Date:</strong> ${new Date(match.date).toLocaleString()}</p>
          <a href="${match.matchviewUrl}" target="_blank" class="watch-btn">Watch Highlights</a>
        `;
        liveScoreContainer.appendChild(matchCard);
      });
    })
    .catch((error) => {
      console.error("Error loading live scores:", error);
      liveScoreContainer.innerHTML = `<p class="error">Unable to load live scores right now.</p>`;
    });
});
