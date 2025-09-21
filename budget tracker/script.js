let salary, familyCount, familyAges = [], savingsPercentage, savingsAmount, remainingSalary;
let budgetItems = {};

function askFamilyDetails() {
  salary = parseFloat(document.getElementById('salary').value);
  if (!salary || salary <= 0) {
    alert('Please enter a valid salary!');
    return;
  }
  document.getElementById('salary-page').style.display = 'none';
  document.getElementById('family-page').style.display = 'block';
}

function askFamilyAges() {
  familyCount = parseInt(document.getElementById('family-count').value);
  if (!familyCount || familyCount <= 0) {
    alert('Please enter a valid number of family members!');
    return;
  }

  let ageInputs = '';
  for (let i = 0; i < familyCount; i++) {
    ageInputs += `
      <label>Member ${i + 1} Age:</label>
      <input type="number" id="age-${i}" placeholder="Enter age of member ${i + 1}">
    `;
  }

  document.getElementById('age-inputs').innerHTML = ageInputs;
  document.getElementById('family-page').style.display = 'none';
  document.getElementById('age-page').style.display = 'block';
}

function askSavings() {
  familyAges = [];
  for (let i = 0; i < familyCount; i++) {
    let age = parseInt(document.getElementById(`age-${i}`).value);
    if (isNaN(age) || age <= 0) {
      alert(`Please enter a valid age for member ${i + 1}`);
      return;
    }
    familyAges.push(age);
  }
  document.getElementById('age-page').style.display = 'none';
  document.getElementById('savings-page').style.display = 'block';
}

function calculateSavings() {
  savingsPercentage = parseFloat(document.getElementById('savings-percentage').value);
  if (isNaN(savingsPercentage) || savingsPercentage < 0 || savingsPercentage > 100) {
    alert('Please enter a valid savings percentage between 0 and 100!');
    return;
  }

  savingsAmount = (salary * savingsPercentage) / 100;
  remainingSalary = salary - savingsAmount;

  document.getElementById('savings-page').style.display = 'none';
  displayBudgetList();
}

function displayBudgetList() {
  const budgetList = document.getElementById('budget-list');

  budgetList.innerHTML = `
    <p><strong>Salary:</strong> ₹${salary}</p>
    <p><strong>Savings:</strong> ₹${savingsAmount} (Remaining: ₹${remainingSalary})</p>

    ${generateExpenseQuestion('rental', 'Do you live in a rented house?', 'Rent')}
    ${generateExpenseQuestion('loan', 'Are you paying any loan?', 'Loan')}
    ${generateExpenseQuestion('waterbill', 'Are you paying water bill this month?', 'Water Bill')}
    ${generateExpenseQuestion('currentbill', 'Are you paying current bill this month?', 'Current Bill')}
    ${generateExpenseQuestion('medicine', 'Are you buying medicine this month?', 'Medicine')}

    <button onclick="calculateBudget()">Calculate Budget</button>
  `;

  document.getElementById('budget-page').style.display = 'block';
}

function generateExpenseQuestion(id, label, field) {
  return `
    <label>${label}</label>
    <select id="${id}-status" onchange="toggleInput('${id}')">
      <option value="no">No</option>
      <option value="yes">Yes</option>
    </select>
    <div id="${id}-amount-div" style="display:none;">
      <label>Enter ${field} Amount:</label>
      <input type="number" id="${id}-amount" value="0">
    </div>
  `;
}

function toggleInput(id) {
  const status = document.getElementById(`${id}-status`).value;
  document.getElementById(`${id}-amount-div`).style.display = status === 'yes' ? 'block' : 'none';
}

function calculateBudget() {
  const rent = getExpense('rental');
  const loan = getExpense('loan');
  const waterBill = getExpense('waterbill');
  const currentBill = getExpense('currentbill');
  const medicine = getExpense('medicine');

  const grocery = familyCount * 1000;
  const vegetables = familyCount * 500;
  const snacks = familyCount * 300;
  const entertainment = familyCount * 400;
  const nonVeg = familyCount * 200 * 2;

  budgetItems = { rent, loan, waterBill, currentBill, medicine, grocery, vegetables, snacks, entertainment, nonVeg };

  const totalExpenses = Object.values(budgetItems).reduce((a, b) => a + b, 0);
  const finalRemaining = remainingSalary - totalExpenses;

  let summaryHTML = `<h3>Budget Summary:</h3><ul>`;
  for (let item in budgetItems) {
    summaryHTML += `<li><strong>${capitalize(item)}:</strong> ₹${budgetItems[item]}</li>`;
  }
  summaryHTML += `</ul><p><strong>Total Expenses:</strong> ₹${totalExpenses}</p>`;
  summaryHTML += `<p><strong>Remaining Salary after Expenses:</strong> ₹${finalRemaining}</p>`;

  document.getElementById('budget-list').innerHTML += summaryHTML;
}

function getExpense(id) {
  return document.getElementById(`${id}-status`).value === 'yes'
    ? parseFloat(document.getElementById(`${id}-amount`).value || 0)
    : 0;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function goToNotesPage() {
  alert("This will redirect to the Notes page. You can build it in a separate HTML file like `notes.html`.");
}
