// SakuKita - Core Logic Engine (SPA)

// Global State
let currentUser = null;
let currentExpenses = [];
let defaultBudget = 3000000; // Rp 3.000.000 default

// Initialization when DOM loaded
document.addEventListener("DOMContentLoaded", () => {
  // Pre-fill today's date in expense input
  const dateInput = document.getElementById("expense-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.value = today;
  }

  // Check persistent session
  const savedUserSession = localStorage.getItem("sakukita_session");
  if (savedUserSession) {
    currentUser = savedUserSession;
    loadUserData();
    showSection("dashboard-section");
  } else {
    showSection("auth-section");
  }
});

// Helper: Show specific section in SPA
function showSection(sectionId) {
  const sections = document.querySelectorAll("section");
  sections.forEach(sec => {
    sec.classList.remove("active");
  });
  
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add("active");
  }
}

// Switch between Register and Login Tabs
function switchAuthTab(type) {
  const tabLogin = document.getElementById("tab-login-btn");
  const tabRegister = document.getElementById("tab-register-btn");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");

  if (type === "login") {
    tabLogin.classList.add("active");
    tabRegister.classList.remove("active");
    loginForm.classList.add("active");
    registerForm.classList.remove("active");
  } else {
    tabLogin.classList.remove("active");
    tabRegister.classList.add("active");
    loginForm.classList.remove("active");
    registerForm.classList.add("active");
  }
}

// Get all stored users from localStorage
function getUsersDB() {
  const users = localStorage.getItem("sakukita_users");
  return users ? JSON.parse(users) : [];
}

// Save users list to localStorage
function saveUsersDB(users) {
  localStorage.setItem("sakukita_users", JSON.stringify(users));
}

// Get all stored expenses from localStorage
function getExpensesDB() {
  const expenses = localStorage.getItem("sakukita_expenses");
  return expenses ? JSON.parse(expenses) : [];
}

// Save expenses list to localStorage
function saveExpensesDB(expenses) {
  localStorage.setItem("sakukita_expenses", JSON.stringify(expenses));
}

// Handle Register Form Submission
function handleRegister(e) {
  e.preventDefault();
  const usernameInput = document.getElementById("register-username").value.trim();
  const passwordInput = document.getElementById("register-password").value;
  const errorMsg = document.getElementById("register-error-msg");

  errorMsg.textContent = "";

  if (usernameInput.length < 3) {
    errorMsg.textContent = "Username minimal 3 karakter.";
    return;
  }

  const users = getUsersDB();
  const isUsernameExists = users.some(u => u.username.toLowerCase() === usernameInput.toLowerCase());

  if (isUsernameExists) {
    errorMsg.textContent = "Username sudah terdaftar.";
    return;
  }

  // Create new user object
  const newUser = {
    username: usernameInput,
    password: passwordInput, // Note: storing plaintext for simplicity, in a real database this is hashed
    budgetLimit: defaultBudget
  };

  users.push(newUser);
  saveUsersDB(users);

  // Success flow: automatically login
  currentUser = usernameInput;
  localStorage.setItem("sakukita_session", currentUser);
  loadUserData();
  showSection("dashboard-section");

  // Reset form
  e.target.reset();
}

// Handle Login Form Submission
function handleLogin(e) {
  e.preventDefault();
  const usernameInput = document.getElementById("login-username").value.trim();
  const passwordInput = document.getElementById("login-password").value;
  const errorMsg = document.getElementById("login-error-msg");

  errorMsg.textContent = "";

  const users = getUsersDB();
  const foundUser = users.find(u => u.username.toLowerCase() === usernameInput.toLowerCase() && u.password === passwordInput);

  if (!foundUser) {
    errorMsg.textContent = "Username atau password salah.";
    return;
  }

  // Login session
  currentUser = foundUser.username;
  localStorage.setItem("sakukita_session", currentUser);
  loadUserData();
  showSection("dashboard-section");

  e.target.reset();
}

// Logout Action
function handleLogout() {
  currentUser = null;
  currentExpenses = [];
  localStorage.removeItem("sakukita_session");
  showSection("auth-section");
  switchAuthTab("login");
}

// Load current user's profile and transaction history
function loadUserData() {
  // Update header text
  document.getElementById("user-greeting").textContent = `Halo, ${currentUser}`;

  // Read transactions
  const allExpenses = getExpensesDB();
  currentExpenses = allExpenses.filter(exp => exp.username === currentUser);

  // Update calculations
  updateDashboard();
}

// Formatter for currency
function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
}

// Calculate totals, update progress bar, and render dashboard values
function updateDashboard() {
  const users = getUsersDB();
  const userProfile = users.find(u => u.username === currentUser);
  const budgetLimit = userProfile ? userProfile.budgetLimit : defaultBudget;

  // Calculate sum of expenses
  const totalExpense = currentExpenses.reduce((sum, item) => sum + parseInt(item.amount), 0);
  const remainingBudget = budgetLimit - totalExpense;

  // Render values
  document.getElementById("budget-limit-display").textContent = formatRupiah(budgetLimit);
  document.getElementById("stat-total-expense").textContent = formatRupiah(totalExpense);
  
  // Format remaining budget with negative handling
  const remainingEl = document.getElementById("stat-remaining");
  const budgetRemainingDisplay = document.getElementById("budget-remaining-display");
  
  if (remainingBudget < 0) {
    remainingEl.textContent = `-${formatRupiah(Math.abs(remainingBudget))}`;
    remainingEl.style.color = "var(--danger)";
    budgetRemainingDisplay.textContent = `Defisit: ${formatRupiah(Math.abs(remainingBudget))}`;
    budgetRemainingDisplay.style.color = "var(--danger)";
  } else {
    remainingEl.textContent = formatRupiah(remainingBudget);
    remainingEl.style.color = "var(--accent)";
    budgetRemainingDisplay.textContent = `Sisa: ${formatRupiah(remainingBudget)}`;
    budgetRemainingDisplay.style.color = "var(--text-secondary)";
  }

  // Update progress bar
  const percentUsed = Math.min((totalExpense / budgetLimit) * 100, 100);
  const progressBar = document.getElementById("budget-progress");
  const budgetPercentText = document.getElementById("budget-percent");

  progressBar.style.width = `${percentUsed}%`;
  budgetPercentText.textContent = `${Math.round((totalExpense / budgetLimit) * 100)}% terpakai`;

  // Adjust progress bar color threshold for a friendly, visual warning
  progressBar.className = "progress-bar";
  if (percentUsed >= 90) {
    progressBar.classList.add("danger");
  } else if (percentUsed >= 70) {
    progressBar.classList.add("warning");
  }

  // Render transactions lists
  filterExpenses();
}

// Filter and render list items
function filterExpenses() {
  const categoryFilter = document.getElementById("category-filter").value;
  const listContainer = document.getElementById("transaction-history-list");
  
  listContainer.innerHTML = "";

  const filtered = categoryFilter === "All" 
    ? currentExpenses 
    : currentExpenses.filter(exp => exp.category === categoryFilter);

  // Sort by date descending, then id descending
  filtered.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    if (dateB - dateA !== 0) return dateB - dateA;
    return b.id - a.id;
  });

  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <div class="empty-state">
        <i class="ph ph-receipt"></i>
        <p>Tidak ada transaksi ditemukan untuk kategori ini.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(exp => {
    const item = document.createElement("div");
    item.className = "transaction-item";
    
    // Pick category emoji
    const emojiMap = {
      "Makanan & Minuman": "🍔",
      "Transportasi": "🚗",
      "Hiburan": "🎬",
      "Tagihan & Utilitas": "⚡",
      "Belanja": "🛍️",
      "Kesehatan": "🏥",
      "Lainnya": "📦"
    };
    const emoji = emojiMap[exp.category] || "📦";

    // Format date readable (dd MMM yyyy)
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    const formattedDate = new Date(exp.date).toLocaleDateString('id-ID', options);

    item.innerHTML = `
      <div class="tx-main">
        <div class="tx-category-icon">${emoji}</div>
        <div class="tx-details">
          <h5>${escapeHTML(exp.note)}</h5>
          <div class="tx-meta">
            <span>${exp.category}</span>
            <div class="divider"></div>
            <span>${formattedDate}</span>
          </div>
        </div>
      </div>
      <div class="tx-amount-section">
        <span class="tx-amount font-mono">${formatRupiah(exp.amount)}</span>
        <button class="btn-delete-tx" onclick="handleDeleteExpense(${exp.id})" title="Hapus transaksi">
          <i class="ph ph-trash"></i>
        </button>
      </div>
    `;
    listContainer.appendChild(item);
  });
}

// Add Expense Transaction
function handleAddExpense(e) {
  e.preventDefault();
  
  const amount = parseInt(document.getElementById("expense-amount").value);
  const category = document.getElementById("expense-category").value;
  const note = document.getElementById("expense-note").value.trim();
  const date = document.getElementById("expense-date").value;

  if (amount <= 0 || !category || !note || !date) return;

  const newExpense = {
    id: Date.now(),
    username: currentUser,
    amount: amount,
    category: category,
    note: note,
    date: date
  };

  const allExpenses = getExpensesDB();
  allExpenses.push(newExpense);
  saveExpensesDB(allExpenses);

  // Update app state
  currentExpenses.push(newExpense);
  updateDashboard();

  // Reset form inputs except date
  document.getElementById("expense-amount").value = "";
  document.getElementById("expense-category").selectedIndex = 0;
  document.getElementById("expense-note").value = "";
}

// Delete Expense Transaction
function handleDeleteExpense(id) {
  const allExpenses = getExpensesDB();
  const updatedExpenses = allExpenses.filter(exp => exp.id !== id);
  saveExpensesDB(updatedExpenses);

  // Update state
  currentExpenses = currentExpenses.filter(exp => exp.id !== id);
  updateDashboard();
}

// Modal handling
function openBudgetModal() {
  const users = getUsersDB();
  const userProfile = users.find(u => u.username === currentUser);
  const currentLimit = userProfile ? userProfile.budgetLimit : defaultBudget;
  
  document.getElementById("budget-limit-input").value = currentLimit;
  document.getElementById("budget-modal").classList.add("active");
}

function closeBudgetModal() {
  document.getElementById("budget-modal").classList.remove("active");
}

// Save Budget limit adjustment
function handleSaveBudget(e) {
  e.preventDefault();
  const newLimit = parseInt(document.getElementById("budget-limit-input").value);
  
  if (newLimit < 1000) return;

  const users = getUsersDB();
  const userIndex = users.findIndex(u => u.username === currentUser);
  
  if (userIndex !== -1) {
    users[userIndex].budgetLimit = newLimit;
    saveUsersDB(users);
  }

  closeBudgetModal();
  updateDashboard();
}

// Simple HTML Escape utility to prevent XSS in transaction items
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
