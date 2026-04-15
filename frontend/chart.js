const ctx = document.getElementById("confusionMatrixChart");

if (ctx) {
    new Chart(ctx, {
        type: "bar",
        data: {
            labels: [
                "True Negatives",
                "False Positives",
                "False Negatives",
                "True Positives"
            ],
            datasets: [{
                label: "Number of Samples",
                data: [1091, 52, 35, 1108],
                backgroundColor: [
                    "rgba(34,197,94,0.8)",
                    "rgba(251,191,36,0.8)",
                    "rgba(249,115,22,0.8)",
                    "rgba(239,68,68,0.8)"
                ],
                borderRadius: 10
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: "#c7d2fe" }
                },
                x: {
                    ticks: { color: "#c7d2fe" }
                }
            }
        }
    });
}
