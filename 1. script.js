console.log("Smart JanSeva AI Loaded Successfully!");
// ==========================================
// 1. COMPLAINT FORM AND AI ANALYSIS
// ==========================================

const complaintForm = document.getElementById("complaintForm");

complaintForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const department = document.getElementById("department").value;
    const description = document.getElementById("description").value;

    const text = description.toLowerCase();

    let priority = "Medium";
    let recommendation = "";
    let rootCause = "";

    // Water Complaint Detection

    if (
        text.includes("water") ||
        text.includes("pani") ||
        text.includes("supply")
    ) {

        priority = "High";

        recommendation = "Inspect water pipelines and check supply disruptions.";

        rootCause = "Possible water pipeline leakage or supply interruption.";

    }

    // Electricity Complaint Detection

    else if (
        text.includes("electricity") ||
        text.includes("bijli") ||
        text.includes("power")
    ) {

        priority = "High";

        recommendation = "Inspect the electricity distribution network.";

        rootCause = "Possible power supply or transformer issue.";

    }

    // Road Complaint Detection

    else if (
        text.includes("road") ||
        text.includes("sadak")
    ) {

        priority = "Medium";

        recommendation = "Inspect the damaged road and prepare a repair plan.";

        rootCause = "Possible road maintenance issue.";

    }

    // Other Complaints

    else {

        recommendation = "Forward complaint to the concerned department.";

        rootCause = "Further investigation is required.";

    }

    const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    }[character]));

    // Display AI Analysis Result

    document.getElementById("result").innerHTML = `

        <h3>AI Complaint Analysis Result</h3>

        <p><b>Citizen:</b> ${escapeHtml(name)}</p>

        <p><b>Department:</b> ${department}</p>

        <p><b>Priority:</b> ${priority}</p>

        <p><b>Possible Root Cause:</b> ${rootCause}</p>

        <p><b>Recommended Action:</b> ${recommendation}</p>

        <p><b>Status:</b> Demo Analysis Completed</p>

    `;


    // Display Root Cause (Heading HTML में पहले से है)

   document.getElementById("rootcause").innerHTML = `
    <h2>Root Cause Detection</h2>
    <p>${rootCause}</p>
`;

    // Display Recommendations

   const recommendationBox = document.getElementById("recommendations");

recommendationBox.innerHTML = `
    <h2>AI Recommendations</h2>
    <p>${recommendation}</p>
`;

    // Update Repeated Complaint Section

    document.getElementById("repeatedIssues").innerHTML = `

        <p>Complaint recorded for ${department}.</p>

        <p>Further complaints are needed to identify repeated issues.</p>

    `;


    // Reset Form

    complaintForm.reset();

});


// ==========================================
// 2. DEPARTMENT ANALYTICS
// ==========================================

if (typeof Chart !== "undefined") {

    new Chart(document.getElementById("complaintChart"), {

        type: "bar",

        data: {

            labels: [

                "Electricity",
                "Water Supply",
                "Road",
                "Health",
                "Municipal"

            ],

            datasets: [{

                label: "Complaints",

                data: [120, 200, 90, 75, 150],

                backgroundColor: "#38bdf8",

                borderRadius: 6

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    labels: {

                        color: "white"

                    }

                }

            },

            scales: {

                x: {

                    ticks: {

                        color: "white"

                    }

                },

                y: {

                    ticks: {

                        color: "white"

                    },

                    beginAtZero: true

                }

            }

        }

    });


    // ==========================================
    // 3. COMPLAINT STATUS ANALYTICS
    // ==========================================

    new Chart(document.getElementById("statusChart"), {

        type: "doughnut",

        data: {

            labels: ["Resolved", "Pending"],

            datasets: [{

                data: [920, 330],

                backgroundColor: ["#22c55e", "#f59e0b"]

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    labels: {

                        color: "white"

                    }

                }

            }

        }

    });

}

else {

    console.error("Chart.js library not loaded. Check internet connection.");

}

// ==========================================
// 4. RESPONSIVE NAVIGATION MENU
// ==========================================

const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const menuLinks = document.querySelectorAll(".sidebar nav a");

function setMenuOpen(isOpen) {
    document.body.classList.toggle("menu-open", isOpen);
    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    }
}

if (menuToggle) {
    menuToggle.addEventListener("click", () => setMenuOpen(true));
}

if (menuClose) {
    menuClose.addEventListener("click", () => setMenuOpen(false));
}

menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
        menuLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
        setMenuOpen(false);
    });
});