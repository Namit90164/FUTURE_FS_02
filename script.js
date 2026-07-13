// ===== DEFAULT DEMO DATA =====
let leads = JSON.parse(localStorage.getItem("leads"));

if (!leads || leads.length === 0) {
    leads = [
        { name: "Rahul Sharma", email: "rahul@email.com", status: "Converted" },
        { name: "Priya Singh", email: "priya@email.com", status: "Contacted" },
        { name: "Amit Verma", email: "amit@email.com", status: "New" },
        { name: "Neha Gupta", email: "neha@email.com", status: "Converted" }
    ];
    localStorage.setItem("leads", JSON.stringify(leads));
}

// ===== SAVE DATA =====
function saveData() {
    localStorage.setItem("leads", JSON.stringify(leads));
}

// ===== NAVIGATION =====
function showDashboard() {
    document.getElementById("dashboardSection").style.display = "block";
    document.getElementById("leadsSection").style.display = "none";
    updateDashboard();
}

function showLeads() {
    document.getElementById("dashboardSection").style.display = "none";
    document.getElementById("leadsSection").style.display = "block";
    displayLeads();
}

// ===== ADD LEAD =====
function addLead() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let status = document.getElementById("status").value;

    if (!name || !email) {
        alert("Please fill all fields");
        return;
    }

    leads.push({ name, email, status });
    saveData();
    displayLeads();
    updateDashboard();

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}

// ===== DISPLAY LEADS =====
function displayLeads() {
    let table = document.getElementById("leadTable");
    table.innerHTML = "";

    leads.forEach((lead, index) => {
        table.innerHTML += `
        <tr>
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.status}</td>
            <td>
                <button onclick="deleteLead(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

// ===== DELETE LEAD =====
function deleteLead(index) {
    leads.splice(index, 1);
    saveData();
    displayLeads();
    updateDashboard();
}

// ===== UPDATE DASHBOARD COUNTS =====
function updateDashboard() {
    document.getElementById("totalLeads").innerText = leads.length;

    document.getElementById("convertedLeads").innerText =
        leads.filter(l => l.status === "Converted").length;

    document.getElementById("contactedLeads").innerText =
        leads.filter(l => l.status === "Contacted").length;
}

// ===== INITIAL LOAD =====
displayLeads();
updateDashboard();