// ================= CONFUSION MATRIX =================
let confusionChart = null;

function renderConfusionMatrix() {
    const canvas = document.getElementById("confusionMatrixChart");
    if (!canvas) return;

    // Destroy existing chart if any
    if (confusionChart) {
        confusionChart.destroy();
        confusionChart = null;
    }

    const ctx = canvas.getContext("2d");

    confusionChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: [
                "True Negatives",
                "False Positives",
                "False Negatives",
                "True Positives"
            ],
            datasets: [{
                label: "Samples",
                data: [1091, 52, 35, 1108],
                backgroundColor: [
                    "#22c55e",
                    "#facc15",
                    "#fb923c",
                    "#ef4444"
                ],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: "#e5e7eb" },
                    grid: { color: "rgba(255,255,255,0.15)" }
                },
                x: {
                    ticks: { color: "#93c5fd" },
                    grid: { display: false }
                }
            }
        }
    });
}

// ================= PHISHING ANALYSIS (DO NOT TOUCH BACKEND) =================
let chart = null;

function analyzeURL() {
    const url = document.getElementById("urlInput").value;
    const error = document.getElementById("error");
    const resultCard = document.getElementById("resultCard");

    error.textContent = "";

    if (!url || !url.startsWith("http")) {
        error.textContent = "Enter a valid URL (http/https)";
        return;
    }

    resultCard.classList.remove("hidden");

    fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
    })
    .then(res => res.json())
    .then(data => {
        const status = data.result;
        const probability = data.confidence;

        document.getElementById("statusText").innerHTML =
            `Status: <strong>${status}</strong>`;
        document.getElementById("probabilityText").innerText =
            `Confidence Score: ${probability}%`;

        updateChart(probability, status);
        addToHistory(url, status, probability);
    })
    .catch(() => {
        error.textContent = "Backend not reachable.";
        resultCard.classList.add("hidden");
    });
}

// ================= RESULT DOUGHNUT =================
function updateChart(probability, status) {
    const ctx = document.getElementById("probChart");

    if (chart) chart.destroy();

    const data = status === "Phishing"
        ? [100 - probability, probability]
        : [probability, 100 - probability];

    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Legitimate", "Phishing"],
            datasets: [{
                data,
                backgroundColor: ["#22c55e", "#ef4444"]
            }]
        }
    });
}

// ================= HISTORY =================
function addToHistory(url, status, probability) {
    const history = JSON.parse(localStorage.getItem("scanHistory")) || [];
    history.unshift({ url, status, probability });
    localStorage.setItem("scanHistory", JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem("scanHistory")) || [];
    const table = document.getElementById("historyTable");
    table.innerHTML = "";

    history.slice(0, 10).forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.url}</td>
            <td>${item.status}</td>
            <td>${item.probability}%</td>
        `;
        table.appendChild(row);
    });
}

renderHistory();

// ================= NAVIGATION =================
const dashboardNav = document.getElementById("dashboardNav");
const statsNav = document.getElementById("statsNav");
const profileNav = document.getElementById("profileNav");
const aboutNav = document.getElementById("aboutNav");
const logoutNav = document.getElementById("logoutNav");

const dashboardSection = document.getElementById("dashboardSection");
const statsSection = document.getElementById("statsSection");
const profileSection = document.getElementById("profileSection");
const aboutSection = document.getElementById("aboutSection");

function hideAll() {
    dashboardSection.style.display = "none";
    statsSection.style.display = "none";
    profileSection.style.display = "none";
    aboutSection.style.display = "none";

    dashboardNav.classList.remove("active");
    statsNav.classList.remove("active");
    profileNav.classList.remove("active");
    aboutNav.classList.remove("active");
}

dashboardNav.onclick = () => {
    hideAll();
    dashboardSection.style.display = "block";
    dashboardNav.classList.add("active");
};

statsNav.onclick = () => {
    hideAll();
    statsSection.style.display = "block";
    statsNav.classList.add("active");

    // 🔥 CRITICAL FIX: render AFTER visible
    setTimeout(renderConfusionMatrix, 50);
};

profileNav.onclick = () => {
    hideAll();
    profileSection.style.display = "block";
    profileNav.classList.add("active");
    loadProfile();
};

aboutNav.onclick = () => {
    hideAll();
    aboutSection.style.display = "block";
    aboutNav.classList.add("active");
};

// ================= LOGOUT (FRONTEND ONLY) =================
document.getElementById("logoutNav").addEventListener("click", function() {

    const toast = document.getElementById("logoutToast");

    // Clear user data
    localStorage.removeItem("username");
    localStorage.removeItem("password");

    // Show animation
    toast.classList.add("show");

    // Redirect after animation
    setTimeout(() => {
        window.location.href = "auth.html"; // change if needed
    }, 2000);
});


// ================= PROFILE SYSTEM =================
// ================= PROFILE LOGIC =================

// Load profile data when Profile section opens
function loadProfile() {
    const username = localStorage.getItem("username");
    const password = localStorage.getItem("password");

    if (username) {
        document.getElementById("profileUsername").value = username;
    }

    if (password) {
        document.getElementById("profilePassword").value = password;
    }
}

// 👁 Toggle password visibility
document.addEventListener("click", function (e) {
    if (e.target.id === "togglePassword") {
        const passwordInput = document.getElementById("profilePassword");
        passwordInput.type =
            passwordInput.type === "password" ? "text" : "password";
    }
});

// Show change password form
document.addEventListener("click", function (e) {
    if (e.target.id === "showChangePasswordBtn") {
        document
            .getElementById("changePasswordForm")
            .classList.toggle("hidden");
    }
});

// Update password
document.addEventListener("click", function (e) {
    if (e.target.id === "updatePasswordBtn") {

        const newPass = document.getElementById("newPassword").value;
        const confirmPass = document.getElementById("confirmPassword").value;
        const errorText = document.getElementById("passwordError");

        errorText.textContent = "";

        if (!newPass || !confirmPass) {
            errorText.textContent = "Please fill both fields.";
            return;
        }

        if (newPass !== confirmPass) {
            errorText.textContent = "Passwords do not match.";
            return;
        }

        // Save new password
        localStorage.setItem("password", newPass);
        document.getElementById("profilePassword").value = newPass;

        // Clear form
        document.getElementById("newPassword").value = "";
        document.getElementById("confirmPassword").value = "";
        document.getElementById("changePasswordForm").classList.add("hidden");

        showSuccessToast();
    }
});

// Toast animation
function showSuccessToast() {
    const toast = document.getElementById("successToast");
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}
