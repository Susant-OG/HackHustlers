// 1. Tab Switching Function
function switchTab(viewId, btnElement) {
    // Hide all view sections
    const sections = document.querySelectorAll('.view-section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });

    // Remove 'active' class from all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show the selected view
    document.getElementById(viewId).classList.remove('hidden');

    // Add 'active' class to the clicked button
    btnElement.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
    
    // --- ADD EXPENSE FUNCTIONALITY ---
    const expenseForm = document.getElementById('expenseForm');
    const expenseList = document.getElementById('expenseList');

    if(expenseForm) {
        expenseForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop page reload

            // Get Input Values
            const amount = document.getElementById('amountInput').value;
            const category = document.getElementById('categoryInput').value;
            const desc = document.getElementById('descInput').value;

            // Basic Validation
            if(amount === '' || desc === '') return;

            // Format Current Date (e.g., "08 Feb 2026")
            const dateObj = new Date();
            const dateString = dateObj.toLocaleDateString('en-GB', {
                day: '2-digit', 
                month: 'short', 
                year: 'numeric'
            });

            // Create New Table Row
            const newRow = document.createElement('tr');
            
            newRow.innerHTML = `
                <td>${dateString}</td>
                <td>${desc}</td>
                <td><span class="badge">${category}</span></td>
                <td class="bold-text">₹${parseFloat(amount).toFixed(2)}</td>
                <td><i class="fas fa-trash delete-icon" onclick="deleteRow(this)"></i></td>
            `;

            // Prepend new row to the table body (add to top)
            expenseList.prepend(newRow);

            // Reset Form
            expenseForm.reset();
        });
    }

    // --- SET BUDGET FUNCTIONALITY (Visual Only) ---
    const budgetForm = document.getElementById('budgetForm');
    
    if(budgetForm) {
        budgetForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const newBudget = document.getElementById('budgetInput').value;
            
            if(newBudget) {
                // Update UI elements with new budget
                document.getElementById('currentLimitDisplay').textContent = `₹${parseFloat(newBudget).toLocaleString('en-IN')}.00`;
                document.getElementById('totalBudgetDisplay').textContent = `₹${parseFloat(newBudget).toLocaleString('en-IN')}.00`;
                alert("Budget Updated Successfully!");
            }
        });
    }
});

// --- DELETE ROW FUNCTION ---
function deleteRow(btn) {
    const row = btn.closest('tr');
    row.remove();
}