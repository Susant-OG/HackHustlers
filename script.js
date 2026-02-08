// Wait for the DOM to fully load before running the script
document.addEventListener('DOMContentLoaded', function () {
    
    // Get the Canvas context
    const ctx = document.getElementById('budgetChart').getContext('2d');
    const updateBtn = document.getElementById('updateChartBtn');

    // Setup the Chart
    let budgetChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Savings', 'Rent', 'Food', 'Entertainment', 'Bills'],
            datasets: [{
                label: 'Monthly Spending ($)',
                data: [1200, 900, 400, 200, 300], // Default data
                backgroundColor: [
                    '#c4f135', // Neon Green (Accent)
                    '#ffffff', // White
                    '#888888', // Grey
                    '#333333', // Dark Grey
                    '#1a1a1a'  // Very Dark
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            cutout: '70%', // Makes it a thin doughnut like modern UI
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#ffffff',
                        font: { family: 'Poppins', size: 12 }
                    }
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true
            }
        }
    });

    // Function to simulate dynamic updates (User Interaction)
    function randomizeData() {
        const newData = Array.from({length: 5}, () => Math.floor(Math.random() * 1000) + 100);
        budgetChart.data.datasets[0].data = newData;
        budgetChart.update();
    }

    // Attach event listener to the button
    if(updateBtn) {
        updateBtn.addEventListener('click', randomizeData);
    }
});