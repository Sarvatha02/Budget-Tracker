// Example Data: You can replace this with real data passed via storage or API
const salary = 50000;
const savings = 10000;
const allocatedBudgets = {
  grocery: 4000,
  vegetables: 2000,
  snacks: 1500,
  rent: 8000,
  loan: 5000,
  waterBill: 500,
  currentBill: 800,
  medicine: 1000,
  entertainment: 2000,
  nonVeg: 1600
};

// Initialize spend tracking
let spentData = {}; // { category: { totalSpent: number, logs: [{date, amount}] } }

// Set top summary
document.getElementById("final-salary").textContent = salary;
document.getElementById("savings").textContent = savings;

const tableBody = document.getElementById("budget-table-body");

function getToday() {
  const now = new Date();
  return now.toISOString().split("T")[0]; // YYYY-MM-DD
}

function createRow(category, allocated) {
  const row = document.createElement("tr");
  const today = getToday();

  // Initialize data if not present
  if (!spentData[category]) {
    spentData[category] = {
      totalSpent: 0,
      logs: []
    };
  }

  row.innerHTML = `
    <td>${capitalize(category)}</td>
    <td>₹${allocated}</td>
    <td>
      <input type="number" min="0" placeholder="₹" 
        onchange="addExpense('${category}', this.value, this)">
    </td>
    <td id="${category}-remaining">₹${allocated}</td>
    <td>${today}</td>
  `;

  tableBody.appendChild(row);
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

window.addExpense = function(category, amount, inputElement) {
  amount = parseFloat(amount);
  if (isNaN(amount) || amount < 0) {
    alert("Enter a valid amount.");
    inputElement.value = '';
    return;
  }

  const today = getToday();
  spentData[category].logs.push({ date: today, amount });
  spentData[category].totalSpent += amount;

  const remaining = allocatedBudgets[category] - spentData[category].totalSpent;
  const remainingCell = document.getElementById(`${category}-remaining`);
  remainingCell.textContent = `₹${remaining >= 0 ? remaining : 0}`;

  inputElement.value = '';
}

function loadTable() {
  for (const category in allocatedBudgets) {
    createRow(category, allocatedBudgets[category]);
  }
}

loadTable();
