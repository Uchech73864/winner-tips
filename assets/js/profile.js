// Load stored user info
document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("userData")) || {
    username: "Guest",
    email: "guest@example.com",
    subscription: "Free",
  };

  document.getElementById("username").textContent = user.username;
  document.getElementById("email").textContent = user.email;
  document.getElementById("subscription").textContent = user.subscription;

  // Edit profile
  document.getElementById("saveProfile").addEventListener("click", () => {
    const newUsername = document.getElementById("editUsername").value.trim();
    const newEmail = document.getElementById("editEmail").value.trim();

    if (newUsername) user.username = newUsername;
    if (newEmail) user.email = newEmail;

    localStorage.setItem("userData", JSON.stringify(user));
    alert("Profile updated successfully!");
    window.location.reload();
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
  });
});
