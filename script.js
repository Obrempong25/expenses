const form = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const expenseList = document.getElementById("expense-list");
const totalDisplay = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Display expenses on page load
updateUI();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = nameInput.value;
    const amount = Number(amountInput.value);

    expenses.push({ name, amount });
    localStorage.setItem("expenses", JSON.stringify(expenses));

    nameInput.value = "";
    amountInput.value = "";

    updateUI();
});

function updateUI() {
    expenseList.innerHTML = "";
    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;

        const li = document.createElement("li");
        li.innerHTML = `
            ${expense.name} - GHC${expense.amount}
            <span class="delete" onclick="deleteExpense(${index})">✖</span>
        `;
        expenseList.appendChild(li);
    });

    totalDisplay.textContent = total;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    updateUI();
}
