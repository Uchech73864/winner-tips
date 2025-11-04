// Admin login logic
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("admin-login-btn");

  loginBtn.addEventListener("click", () => {
    const username = document.getElementById("admin-username").value.trim();
    const password = document.getElementById("admin-password").value.trim();
    const msg = document.getElementById("login-msg");

    if (username === "admin" && password === "1234") {
      msg.style.color = "lightgreen";
      msg.textContent = "Login successful!";
      setTimeout(() => {
        window.location.href = "admin-dashboard.html";
      }, 1000);
    } else {
      msg.style.color = "tomato";
      msg.textContent = "Invalid username or password!";
    }
  });
});
