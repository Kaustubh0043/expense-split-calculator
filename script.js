let people = [];
let paidAmount = {};
let totalExpense = 0;
let expenseHistory = [];

/* ================= ROLE SELECTION ================= */

function selectRole(role) {
    document.getElementById("roleScreen").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
    document.getElementById("roleDisplay").innerText = "Logged in as: " + role;
}

/* ================= ADD PERSON ================= */

function addPerson() {
    let name = document.getElementById("personName").value.trim();
    if (name === "" || people.includes(name)) return;

    people.push(name);
    paidAmount[name] = 0;

    document.getElementById("personName").value = "";
    updatePeopleList();
    updateDropdown();
}

function updatePeopleList() {
    let list = document.getElementById("peopleList");
    list.innerHTML = "";

    people.forEach(person => {
        let li = document.createElement("li");
        li.textContent = person;
        list.appendChild(li);
    });
}

function updateDropdown() {
    let select = document.getElementById("payerSelect");
    select.innerHTML = "";

    people.forEach(person => {
        let option = document.createElement("option");
        option.value = person;
        option.textContent = person;
        select.appendChild(option);
    });
}

/* ================= ADD EXPENSE ================= */

function addExpense() {
    let payer = document.getElementById("payerSelect").value;
    let amount = parseFloat(document.getElementById("amount").value);

    if (!payer || isNaN(amount) || amount <= 0) return;

    paidAmount[payer] += amount;
    totalExpense += amount;

    expenseHistory.push(`${payer} paid ₹${amount.toFixed(2)}`);

    updateHistory();
    document.getElementById("amount").value = "";
}

function updateHistory() {
    let list = document.getElementById("expenseHistory");
    list.innerHTML = "";

    expenseHistory.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}

/* ================= CALCULATE BALANCE ================= */

function calculate() {
    if (people.length === 0) return;

    let share = totalExpense / people.length;
    let resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";

    let totalP = document.createElement("p");
    totalP.innerHTML = `<strong>Total Expense:</strong> ₹${totalExpense.toFixed(2)}`;
    resultDiv.appendChild(totalP);

    let shareP = document.createElement("p");
    shareP.innerHTML = `<strong>Each Person Share:</strong> ₹${share.toFixed(2)}`;
    resultDiv.appendChild(shareP);

    resultDiv.appendChild(document.createElement("hr"));

    people.forEach(person => {
        let balance = paidAmount[person] - share;
        let p = document.createElement("p");

        if (balance > 0) {
            p.textContent = `${person} should receive ₹${balance.toFixed(2)}`;
            p.style.color = "green";
        } else if (balance < 0) {
            p.textContent = `${person} owes ₹${(-balance).toFixed(2)}`;
            p.style.color = "red";
        } else {
            p.textContent = `${person} is settled up`;
        }

        resultDiv.appendChild(p);
    });
}

/* ================= ENTER KEY SUPPORT ================= */

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("personName").addEventListener("keypress", function(e) {
        if (e.key === "Enter") addPerson();
    });

    document.getElementById("amount").addEventListener("keypress", function(e) {
        if (e.key === "Enter") addExpense();
    });

});

/* ================= AGE GATE ================= */

document.addEventListener("DOMContentLoaded", function() {
    const ageGate = document.getElementById("age-gate");
    const yesBtn = document.getElementById("yes-btn");
    const noBtn = document.getElementById("no-btn");

    // Show age gate on load
    ageGate.style.display = "flex";

    yesBtn.addEventListener("click", function() {
        ageGate.style.display = "none";
    });

    noBtn.addEventListener("click", function() {
        window.location.href = "https://www.google.com";
    });
});

/* ================= THEME TOGGLE ================= */

function toggleTheme() {
    document.body.classList.toggle("light-mode");

    const icon = document.getElementById("themeIcon");

    if (document.body.classList.contains("light-mode")) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
}
