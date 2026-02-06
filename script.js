function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === "" || password === "") {
    alert("Please enter email and password");
    return;
  }

  // Fake authentication
  localStorage.setItem("loggedIn", "true");
  localStorage.setItem("userEmail", email);

  window.location.href = "dashboard.html";
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// Protect dashboard
if (window.location.pathname.includes("dashboard.html")) {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  } else {
    document.getElementById("welcomeText").innerText =
      "Welcome, " + localStorage.getItem("userEmail");
  }
}
