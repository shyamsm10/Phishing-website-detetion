document.addEventListener("DOMContentLoaded", () => {

    const loginView = document.getElementById("loginView");
    const registerView = document.getElementById("registerView");

    const showRegister = document.getElementById("showRegister");
    const showLogin = document.getElementById("showLogin");

    showRegister.addEventListener("click", e => {
        e.preventDefault();
        loginView.classList.add("hidden");
        registerView.classList.remove("hidden");
    });

    showLogin.addEventListener("click", e => {
        e.preventDefault();
        registerView.classList.add("hidden");
        loginView.classList.remove("hidden");
    });

 document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();

    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    // Store login data
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    window.location.href = "dashboard.html";
});



    document.getElementById("registerForm").addEventListener("submit", e => {
        e.preventDefault();

        showSuccessAlert("🎉 Registration Successful!");

        setTimeout(() => {
            registerView.classList.add("hidden");
            loginView.classList.remove("hidden");
        }, 1800);
    });

});

/* Success Alert Function */
function showSuccessAlert(message) {
    const alert = document.createElement("div");
    alert.className = "success-alert";
    alert.innerText = message;

    document.body.appendChild(alert);

    setTimeout(() => {
        alert.classList.add("show");
    }, 100);

    setTimeout(() => {
        alert.classList.remove("show");
        setTimeout(() => alert.remove(), 400);
    }, 1500);
}
