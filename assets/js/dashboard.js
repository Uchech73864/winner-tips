// Navbar toggle
document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('show');
});

// Display logged-in user
const users = JSON.parse(localStorage.getItem('users')) || [];
const lastUser = users[users.length - 1];
if (lastUser) {
    document.getElementById('username-display').textContent = lastUser.username;
    document.getElementById('email-display').textContent = lastUser.email;
}

// Logout
document.getElementById('logout-btn').addEventListener('click', () => {
    alert('Logged out!');
    window.location.href = 'login.html';
});

// VIP Bets data
const vipBets = [
    { id: 1, name: "Double Correct Score", odds: 150, price: 30000, code: "not avaible" },
    { id: 2, name: "Weekend Special", odds: 30.50, price: 7000, code: "VIP456XYZ" },
    { id: 3, name: "Over 2.5 Picks", odds: 15.50, price: 5000, code: "VIP789LMN" }
];

const vipContainer = document.getElementById('vip-bets');
const purchased = JSON.parse(localStorage.getItem('purchasedBets')) || [];

vipBets.forEach(bet => {
    const card = document.createElement('div');
    card.classList.add('code-card');

    // check if already purchased
    const isPurchased = purchased.includes(bet.id);

    card.innerHTML = `
        <h3>${bet.name}</h3>
        <p>Odds: ${bet.odds}</p>
        <p>Price: ₦${bet.price.toLocaleString()}</p>
        <a href="#" class="view-btn" data-id="${bet.id}" data-price="${bet.price}">
            ${isPurchased ? bet.code : "Buy Now"}
        </a>
    `;
    vipContainer.appendChild(card);
});

// Recent Wins
const recentWins = [
    { name: "VIP Combo", amount: "₦1,020,000", img: "../assets/images/win1.jpg" },
    { name: "Weekend Special", amount: "₦755,000", img: "../assets/images/win2.jpg" },
    { name: "Over 2.5 Picks", amount: "₦56,000", img: "../assets/images/win3.jpg" }
];
const winContainer = document.getElementById('recent-wins');
recentWins.forEach(win => {
    const winCard = document.createElement('div');
    winCard.classList.add('win-card');
    winCard.innerHTML = `
        <img src="${win.img}" alt="${win.name}">
        <p>${win.name}</p>
        <p>Won: ${win.amount}</p>
    `;
    winContainer.appendChild(winCard);
});
document.addEventListener("DOMContentLoaded", () => {
  const betCards = document.querySelectorAll(".vip-card");

  // Load purchased bets
  let purchased = JSON.parse(localStorage.getItem("purchasedBets")) || [];
  const currentTime = Date.now();

  // Filter out expired bets (older than 24 hours)
  purchased = purchased.filter(p => currentTime - p.time <= 24 * 60 * 60 * 1000);
  localStorage.setItem("purchasedBets", JSON.stringify(purchased));

  // Loop through each bet card
  betCards.forEach(card => {
    const betId = card.getAttribute("data-id");
    const buyBtn = card.querySelector(".buy-btn");
    const price = card.getAttribute("data-price");
    const vipCode = card.getAttribute("data-code");

    const isPurchased = purchased.some(p => p.id === betId);

    if (isPurchased) {
      // Show the VIP code instead of Buy Now
      buyBtn.textContent = vipCode;
      buyBtn.style.background = "#0f0";
      buyBtn.disabled = true;
    } else {
      // Add Buy Now event
      buyBtn.addEventListener("click", () => {
        alert(`You selected bet ID ${betId} for ₦${price}`);

        const handler = PaystackPop.setup({
          key: "pk_live_your_paystack_public_key_here", // replace with your live Paystack public key
          email: "customer@example.com", // you can replace with user's email
          amount: parseInt(price) * 100, // Convert to kobo
          currency: "NGN",
          ref: "WINTIPS-" + Math.floor(Math.random() * 1000000000 + 1),
          callback: function(response) {
            alert("Payment successful! Ref: " + response.reference);

            // Save purchased bet with timestamp
            let purchased = JSON.parse(localStorage.getItem("purchasedBets")) || [];
            purchased = purchased.filter(p => p.id !== betId);
            purchased.push({ id: betId, time: Date.now() });
            localStorage.setItem("purchasedBets", JSON.stringify(purchased));

            // Update UI
            buyBtn.textContent = vipCode;
            buyBtn.style.background = "#0f0";
            buyBtn.disabled = true;
          },
          onClose: function() {
            alert("Transaction was not completed, window closed.");
          }
        });
        handler.openIframe();
      });
    }
  });

  // Optional: Check for expired access and alert user
  const expired = JSON.parse(localStorage.getItem("purchasedBets")) || [];
  expired.forEach(p => {
    if (currentTime - p.time > 24 * 60 * 60 * 1000) {
      alert("Your VIP access has expired. Please buy again to view the code.");
    }
  });
});
