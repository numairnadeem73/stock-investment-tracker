// Hardcoded stock prices dictionary
        const stockPrices = {
            "AAPL": 180.50,
            "TSLA": 250.75,
            "GOOGL": 135.20,
            "MSFT": 378.85,
            "AMZN": 145.30,
            "META": 325.60,
            "NVDA": 875.25,
            "NFLX": 445.90,
            "AMD": 125.40,
            "INTC": 45.75
        };

        let portfolio = [];

        // Initialize the app
        function initializeApp() {
            populateStockPrices();
            populateStockSelect();
            updatePortfolioDisplay();
        }

        // Display available stock prices
        function populateStockPrices() {
            const priceGrid = document.getElementById('priceGrid');
            priceGrid.innerHTML = '';
            
            Object.entries(stockPrices).forEach(([symbol, price]) => {
                const priceItem = document.createElement('div');
                priceItem.className = 'price-item';
                priceItem.innerHTML = `
                    <div class="stock-symbol">${symbol}</div>
                    <div class="stock-price">$${price.toFixed(2)}</div>
                `;
                priceGrid.appendChild(priceItem);
            });
        }

        // Populate stock selection dropdown
        function populateStockSelect() {
            const stockSelect = document.getElementById('stockSelect');
            stockSelect.innerHTML = '<option value="">Select a stock...</option>';
            
            Object.keys(stockPrices).forEach(symbol => {
                const option = document.createElement('option');
                option.value = symbol;
                option.textContent = `${symbol} - $${stockPrices[symbol].toFixed(2)}`;
                stockSelect.appendChild(option);
            });
        }

        // Add stock to portfolio
        function addStock() {
            const stockSelect = document.getElementById('stockSelect');
            const quantityInput = document.getElementById('quantity');
            
            const selectedStock = stockSelect.value;
            const quantity = parseInt(quantityInput.value);
            
            if (!selectedStock) {
                alert('Please select a stock symbol');
                return;
            }
            
            if (!quantity || quantity <= 0) {
                alert('Please enter a valid quantity');
                return;
            }
            
            // Check if stock already exists in portfolio
            const existingIndex = portfolio.findIndex(item => item.symbol === selectedStock);
            
            if (existingIndex !== -1) {
                // Update existing stock quantity
                portfolio[existingIndex].quantity += quantity;
            } else {
                // Add new stock to portfolio
                portfolio.push({
                    symbol: selectedStock,
                    quantity: quantity,
                    price: stockPrices[selectedStock]
                });
            }
            
            // Clear inputs
            stockSelect.value = '';
            quantityInput.value = '';
            
            updatePortfolioDisplay();
        }

        // Remove stock from portfolio
        function removeStock(index) {
            portfolio.splice(index, 1);
            updatePortfolioDisplay();
        }

        // Update portfolio display and total value
        function updatePortfolioDisplay() {
            const portfolioItems = document.getElementById('portfolioItems');
            const totalValue = document.getElementById('totalValue');
            
            if (portfolio.length === 0) {
                portfolioItems.innerHTML = '<p style="text-align: center; color: #7f8c8d; padding: 20px;">No stocks in portfolio yet. Add some stocks to get started!</p>';
                totalValue.textContent = '$0.00';
                return;
            }
            
            let total = 0;
            portfolioItems.innerHTML = '';
            
            portfolio.forEach((stock, index) => {
                const value = stock.quantity * stock.price;
                total += value;
                
                const portfolioItem = document.createElement('div');
                portfolioItem.className = 'portfolio-item';
                portfolioItem.innerHTML = `
                    <div class="stock-info">
                        <div class="stock-name">${stock.symbol}</div>
                        <div class="stock-details">${stock.quantity} shares × $${stock.price.toFixed(2)}</div>
                    </div>
                    <div style="display: flex; align-items: center;">
                        <div class="stock-value">$${value.toFixed(2)}</div>
                        <button class="remove-btn" onclick="removeStock(${index})">Remove</button>
                    </div>
                `;
                portfolioItems.appendChild(portfolioItem);
            });
            
            totalValue.textContent = `$${total.toFixed(2)}`;
        }

        // Download portfolio as CSV
        function downloadPortfolio() {
            if (portfolio.length === 0) {
                alert('No stocks in portfolio to download');
                return;
            }
            
            let csvContent = 'Stock Symbol,Quantity,Price per Share,Total Value\n';
            let grandTotal = 0;
            
            portfolio.forEach(stock => {
                const value = stock.quantity * stock.price;
                grandTotal += value;
                csvContent += `${stock.symbol},${stock.quantity},${stock.price.toFixed(2)},${value.toFixed(2)}\n`;
            });
            
            csvContent += `\nTotal Portfolio Value,,,$${grandTotal.toFixed(2)}`;
            
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `stock_portfolio_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        }

        // Handle Enter key in quantity input
        document.getElementById('quantity').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addStock();
            }
        });

        // Initialize the app when page loads
        initializeApp();

(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'98c8d20a62e5fbff',t:'MTc2MDEyNzY0OC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();