
// ====================================
// SPENDWISE - JAVASCRIPT FOUNDATION
// ====================================

// 1. APPLICATION VARIABLES

const appName = "SpendWise";
const currency = "KSh";

// ====================================
// 2. COLLECT USER INPUT USING PROMPTS
// ====================================

function getAmountFromPrompt(message) {
    const userInput = prompt(message);

    if (userInput === null || userInput.trim() === "") {
        return null;
    }

    const amount = Number(userInput.replace(/,/g, ""));

    if (!Number.isFinite(amount) || amount < 0) {
        return null;
    }

    return amount;
}

// Ask the user for their monthly budget
let monthlyBudget = getAmountFromPrompt(
    "Enter your monthly budget in KSh:"
);

// Validate budget
if (monthlyBudget === null) {
    alert("Invalid budget. Your budget will be set to 0.");
    monthlyBudget = 0;
}

// Ask for the first expense
const firstExpenseName = prompt(
    "Enter your first expense name (e.g. Groceries):"
) || "";

const firstExpenseAmount = getAmountFromPrompt(
    "Enter the expense amount in KSh:"
);

// ====================================
// 3. STORE EXPENSE DATA
// ====================================

const expenses = [];

if (
    firstExpenseName.trim() !== "" &&
    firstExpenseAmount !== null &&
    firstExpenseAmount > 0
) {
    expenses.push({
        name: firstExpenseName.trim(),
        amount: firstExpenseAmount,
        category: "General",
        date: new Date().toISOString().slice(0, 10)
    });
}

// ====================================
// 4. BUDGET CALCULATION FUNCTIONS
// ====================================

// Calculate total expenses
function calculateTotalExpenses(expenseList) {
    return expenseList.reduce(
        (total, expense) => total + expense.amount,
        0
    );
}

// Calculate remaining balance
function calculateBalance(budget, totalExpenseAmount) {
    return budget - totalExpenseAmount;
}

// Format money values
function formatMoney(amount) {
    return `${currency} ${amount.toLocaleString()}`;
}

// ====================================
// 5. DISPLAY BUDGET RESULTS
// ====================================

function displayBudgetSummary() {

    const totalExpenses = calculateTotalExpenses(expenses);

    const remainingBalance = calculateBalance(
        monthlyBudget,
        totalExpenses
    );

    console.group("SPENDWISE BUDGET SUMMARY");

    console.log("Application:", appName);

    console.log(
        "Monthly Budget:",
        formatMoney(monthlyBudget)
    );

    console.log("Expense Records:");

    if (expenses.length > 0) {
        console.table(expenses);
    } else {
        console.log("No expenses recorded yet.");
    }

    console.log(
        "Total Expenses:",
        formatMoney(totalExpenses)
    );

    console.log(
        "Remaining Balance:",
        formatMoney(remainingBalance)
    );

    if (remainingBalance < 0) {
        console.warn("Warning: You are over your budget!");
    }

    console.groupEnd();
}

// Display initial results
displayBudgetSummary();

// ====================================
// 6. COLLECT EXPENSES FROM THE FORM
// ====================================

const expenseForm = document.querySelector(".expense-form");

if (expenseForm) {

    expenseForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const expenseName = document.querySelector(
            "#expense-name"
        ).value.trim();

        const expenseAmount = Number(
            document.querySelector("#amount").value
        );

        const expenseCategory = document.querySelector(
            "#category"
        ).value;

        const expenseDate = document.querySelector(
            "#date"
        ).value;

        // Validate expense information
        if (
            expenseName === "" ||
            !Number.isFinite(expenseAmount) ||
            expenseAmount <= 0 ||
            expenseCategory === "" ||
            expenseDate === ""
        ) {
            alert("Please enter valid expense information.");
            return;
        }

        // Store new expense
        expenses.push({
            name: expenseName,
            amount: expenseAmount,
            category: expenseCategory,
            date: expenseDate
        });

        console.log("New expense successfully added!");

        // Recalculate budget
        displayBudgetSummary();

        // Clear the form
        expenseForm.reset();

    });
}

console.log("SpendWise JavaScript loaded successfully!");
