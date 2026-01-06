/*
ID & Name:[223104777 & Abdalrahman Salah]
Course: CSE211 Web Programming
Assignment: Course Project
Date: 
Description: BudgetCalculator class for calculating event-related costs including tickets,
             transport, and food. Dynamically displays results and generates visual chart 
             representation of cost distribution

*/

class BudgetCalculator {
    constructor() {
        this.setupCalculator();
    }

    setupCalculator() {
        const form = document.getElementById('budgetForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.calculateBudget();
            });
        }

        const calculateBtn = document.getElementById('calculate-btn');
        if (calculateBtn) {
            calculateBtn.addEventListener('click', () => this.calculateBudget());
        }

        const resetBtn = document.getElementById('reset-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetCalculator());
        }

        const inputs = document.querySelectorAll('.budget-input');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (this.shouldAutoCalculate()) {
                    this.calculateBudget();
                }
            });
        });
    }

    shouldAutoCalculate() {
        const autoCalc = document.getElementById('auto-calculate');
        return autoCalc ? autoCalc.checked : false;
    }

    calculateBudget() {
        const ticketCost = parseFloat(document.getElementById('ticket-cost')?.value) || 0;
        const transportCost = parseFloat(document.getElementById('transport-cost')?.value) || 0;
        const foodCost = parseFloat(document.getElementById('food-cost')?.value) || 0;

        const totalCost = ticketCost + transportCost + foodCost;

        const costs = {
            ticketCost,
            transportCost,
            foodCost,
            totalCost
        };

        this.displayResults(costs);
        this.createChart(costs);
        this.animateResults();
    }

    displayResults(costs) {
        const resultsDiv = document.getElementById('budget-results');
        if (!resultsDiv) return;

        resultsDiv.innerHTML = `
            <div class="budget-breakdown">
                <h3>Budget Breakdown</h3>
                <div class="cost-items">
                    <div class="cost-item">
                        <span class="cost-label">Ticket Cost:</span>
                        <span class="cost-value">$${costs.ticketCost.toFixed(2)}</span>
                    </div>
                    <div class="cost-item">
                        <span class="cost-label">Transport Cost:</span>
                        <span class="cost-value">$${costs.transportCost.toFixed(2)}</span>
                    </div>
                    <div class="cost-item">
                        <span class="cost-label">Food Cost:</span>
                        <span class="cost-value">$${costs.foodCost.toFixed(2)}</span>
                    </div>
                    <div class="cost-item total-cost">
                        <span class="cost-label"><strong>Total Cost:</strong></span>
                        <span class="cost-value"><strong>$${costs.totalCost.toFixed(2)}</strong></span>
                    </div>
                </div>
            </div>
        `;
        
        resultsDiv.style.display = 'block';
    }

    createChart(costs) {
        const chartDiv = document.getElementById('budget-chart');
        if (!chartDiv) return;

        const data = {
            'Ticket': costs.ticketCost,
            'Transport': costs.transportCost,
            'Food': costs.foodCost
        };

        const total = Object.values(data).reduce((sum, val) => sum + val, 0);
        
        if (total === 0) {
            chartDiv.innerHTML = '<p style="text-align: center; color: #666;">Enter values to see the breakdown chart</p>';
            return;
        }

        let chartHTML = '<div class="chart-container"><h3>Cost Distribution</h3><div class="chart-bars">';
        
        const colors = ['#2E5AAC', '#3D7CE3', '#5B9AFF'];
        let colorIndex = 0;

        for (let [label, value] of Object.entries(data)) {
            if (value > 0) {
                const percentage = (value / total * 100).toFixed(1);
                chartHTML += `
                    <div class="chart-bar-item">
                        <div class="bar-info">
                            <span class="bar-label">${label}</span>
                            <span class="bar-amount">$${value.toFixed(2)} (${percentage}%)</span>
                        </div>
                        <div class="bar-container">
                            <div class="bar-fill" style="width: 0%; background-color: ${colors[colorIndex]}" data-width="${percentage}"></div>
                        </div>
                    </div>
                `;
                colorIndex++;
            }
        }
        
        chartHTML += '</div></div>';
        chartDiv.innerHTML = chartHTML;

        setTimeout(() => {
            const bars = chartDiv.querySelectorAll('.bar-fill');
            bars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            });
        }, 100);
    }

    animateResults() {
        const results = document.getElementById('budget-results');
        if (results) {
            results.style.animation = 'fadeInUp 0.5s ease-in-out';
        }
    }

    resetCalculator() {
        const inputs = document.querySelectorAll('.budget-input');
        inputs.forEach(input => {
            if (!input.readOnly) {
                input.value = '';
            }
        });

        const resultsDiv = document.getElementById('budget-results');
        if (resultsDiv) {
            resultsDiv.style.display = 'none';
        }

        const chartDiv = document.getElementById('budget-chart');
        if (chartDiv) {
            chartDiv.innerHTML = '';
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const budgetCalculator = new BudgetCalculator();
});