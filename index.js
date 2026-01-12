// HTML elements
const form = document.getElementById("contributionForm");
const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const tableBody = document.getElementById("contributionTable");
const totalAmountEl = document.getElementById("totalAmount");
const progressEl = document.getElementById("progress");
const clearAllBtn = document.getElementById("clearAllBtn");

const TARGET_AMOUNT = 5000;

let contributions = JSON.parse(localStorage.getItem("contributions")) || [];

renderContributions();

// Add contribution
form.addEventListener("submit", e => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);
    if (!name || amount <= 0) { alert("Please enter valid values"); return; }

    contributions.push({ name, amount, date: new Date().toLocaleDateString() });
    saveAndRender();
    nameInput.value = ""; amountInput.value = "";
});

function saveAndRender() {
    localStorage.setItem("contributions", JSON.stringify(contributions));
    renderContributions();
}

function renderContributions() {
    tableBody.innerHTML = "";
    let total = 0;

    contributions.forEach((item, index) => {
        total += item.amount;
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.amount}</td>
            <td>${item.date}</td>
            <td><button class="delete-btn" data-index="${index}">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });

    totalAmountEl.textContent = total;
    progressEl.textContent = `${total} / ${TARGET_AMOUNT}`;

    // Delete buttons
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = Number(btn.getAttribute("data-index"));
            contributions.splice(idx, 1);
            saveAndRender();
        });
    });
}

// Clear all
clearAllBtn.addEventListener("click", () => {
    if (confirm("Delete all contributions?")) {
        contributions = [];
        saveAndRender();
    }
});

// Sorting
const headers = document.querySelectorAll("th[data-sort]");
let sortDirection = { name: "asc", amount: "asc", date: "asc" };

headers.forEach(header => {
    header.addEventListener("click", () => {
        const key = header.getAttribute("data-sort");
        const direction = sortDirection[key];

        contributions.sort((a,b) => {
            if (key === "name") return direction==="asc"? a.name.localeCompare(b.name): b.name.localeCompare(a.name);
            if (key === "amount") return direction==="asc"? a.amount-b.amount: b.amount-a.amount;
            if (key === "date") return direction==="asc"? new Date(a.date)-new Date(b.date): new Date(b.date)-new Date(a.date);
        });

        sortDirection[key] = direction==="asc"?"desc":"asc";
        renderContributions();
    });
});
