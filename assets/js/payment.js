document.addEventListener("click", function(e) {
    if (e.target.classList.contains("view-btn")) {
        e.preventDefault();
        const button = e.target;
        const betId = parseInt(button.dataset.id);
        const amount = parseInt(button.dataset.price);

        if (isNaN(amount) || amount <= 0) {
            alert("Invalid transaction amount.");
            return;
        }

        // Initialize Paystack
        let handler = PaystackPop.setup({
            key: "pk_test_17f90f7078f6c362b8d9f8512306ff813abf4f70", // replace with your own public key
            email: "user@example.com",
            amount: amount * 100, // convert to kobo
            currency: "NGN",
            callback: function(response) {
                alert("Payment successful! Reference: " + response.reference);
                
                // Save purchased bet
                let purchased = JSON.parse(localStorage.getItem("purchasedBets")) || [];
                if (!purchased.includes(betId)) {
                    purchased.push(betId);
                    localStorage.setItem("purchasedBets", JSON.stringify(purchased));
                }

                // Replace button text with VIP code
                const vipBet = document.querySelector(`[data-id="${betId}"]`);
                if (vipBet) {
                    const bet = vipBets.find(b => b.id === betId);
                    vipBet.textContent = bet.code;
                }
            },
            onClose: function() {
                alert("Payment window closed.");
            }
        });

        handler.openIframe();
    }
});
