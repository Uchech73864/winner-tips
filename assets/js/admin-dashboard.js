document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("betForm");
  const container = document.getElementById("betCodesContainer");

  // ✅ Fetch and show all bet codes
  function loadBetCodes() {
    fetch("../backend/getbetCodes.php")
      .then(res => res.json())
      .then(data => {
        container.innerHTML = "";

        if (data.length === 0) {
          container.innerHTML = "<p>No bet codes added yet.</p>";
          return;
        }

        data.forEach(bet => {
          const div = document.createElement("div");
          div.classList.add("bet-card");
          div.innerHTML = `
            <p><strong>Plan:</strong> ${bet.plan_name}</p>
            <p><strong>Odds:</strong> ${bet.odds}</p>
            <p><strong>Price:</strong> ₦${bet.price}</p>
            <p><strong>Code:</strong> ${bet.code}</p>
            <button onclick="editBet(${bet.id}, '${bet.plan_name}', '${bet.odds}', '${bet.price}', '${bet.code}')">Edit</button>
            <button onclick="deleteBet(${bet.id})">Delete</button>
            <hr>
          `;
          container.appendChild(div);
        });
      })
      .catch(err => console.error("Error loading bets:", err));
  }

  loadBetCodes();

  // ✅ Add new bet code
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(form);

    fetch("../backend/AddBetcode.php", {
      method: "POST",
      body: formData
    })
      .then(res => res.text())
      .then(data => {
        alert(data);
        form.reset();
        loadBetCodes();
      })
      .catch(err => console.error("Error adding bet:", err));
  });

  // ✅ Edit bet code
  window.editBet = function (id, plan_name, odds, price, code) {
    const newPlan = prompt("Enter new Plan Name:", plan_name);
    const newOdds = prompt("Enter new Odds:", odds);
    const newPrice = prompt("Enter new Price (₦):", price);
    const newCode = prompt("Enter new Bet Code:", code);

    if (!newPlan || !newOdds || !newPrice || !newCode) {
      alert("All fields are required!");
      return;
    }

    fetch("../backend/editBetCode.php", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `id=${id}&plan_name=${newPlan}&odds=${newOdds}&price=${newPrice}&code=${newCode}`
    })
      .then(res => res.text())
      .then(data => {
        alert(data);
        loadBetCodes();
      })
      .catch(err => console.error("Error editing bet:", err));
  };

  // ✅ Delete bet code
  window.deleteBet = function (id) {
    if (!confirm("Are you sure you want to delete this bet code?")) return;

    fetch("../backend/deleteBetCode.php", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `id=${id}`
    })
      .then(res => res.text())
      .then(data => {
        alert(data);
        loadBetCodes();
      })
      .catch(err => console.error("Error deleting bet:", err));
  };
});
