document.addEventListener('DOMContentLoaded', function() {
    const billTableBody = document.querySelector('#Bill-Table tbody');
    const totalAmountSpan = document.getElementById('Total-Amount');
    const addItemButton = document.querySelector('.Add-Item');
    const calculateChangeButton = document.querySelector('.Calculate-Change');
    const clearAllButton = document.querySelector('.Clear-All');
    const availableTable = document.querySelector('.Available-Table tbody');
    
    const totalDisplay = document.querySelector('.TOTAL');
    const amountDisplay = document.querySelector('.AMOUNT');
    const changeDisplay = document.querySelector('.CHANGE');

    let itemCounter = 1;
    let totalAmount = 0;  
    function updateTotal() {
        totalAmountSpan.textContent = totalAmount.toFixed(2);
        totalDisplay.textContent = totalAmount.toFixed(2);
    } 
    function addItemToBill(name, price, quantity = 1) {
        // Remove the "no item added yet" placeholder row if it exists
        const placeholderRow = billTableBody.querySelector('.placeholder-row');
        if (placeholderRow) {
            placeholderRow.closest('tr').remove();
        }
        
        const total = price * quantity;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${itemCounter}</td>
            <td>${name}</td>
            <td>${price.toFixed(2)}</td>
            <td>${quantity}</td>
            <td>${total.toFixed(2)}</td>
            <td style="text-align: center;"><button class="Remove-Item" data-price="${total}">Remove</button></td>
        `;
        
        const removeButton = row.querySelector('.Remove-Item');
        removeButton.addEventListener('click', function() {
            const itemTotal = parseFloat(removeButton.dataset.price);
            totalAmount -= itemTotal;
            updateTotal();
            row.remove();
            
            // Show placeholder if table is empty
            if (billTableBody.querySelectorAll('tr').length === 0) {
                billTableBody.innerHTML = `<tr>
                        <td colspan="6" class="placeholder-row fas fa-shopping-cart">  <br><br>   no item <br>added yet <br><br></td>
                    </tr>`;
            }
        });
        
        billTableBody.appendChild(row);
        totalAmount += total;
        updateTotal();
        itemCounter++;
    } 
    addItemButton.addEventListener('click', function() {
        const itemName = document.getElementById('Item-Name').value.trim();
        const itemPrice = parseFloat(document.getElementById('Item-Price').value);
        const quantity = parseInt(document.getElementById('Quantity').value);

        if (itemName && !isNaN(itemPrice) && itemPrice > 0 && !isNaN(quantity) && quantity > 0) {
            addItemToBill(itemName, itemPrice, quantity); 
            document.getElementById('Item-Name').value = '';
            document.getElementById('Item-Price').value = '';
            document.getElementById('Quantity').value = '1';
        } else {
            alert('Please enter valid item name, price, and quantity.');
        }
    }); 
    availableTable.addEventListener('click', function(e) {
        if (e.target.tagName === 'TD') {
            const row = e.target.parentElement;
            const cells = row.querySelectorAll('td');
            if (cells.length === 2) {
                const name = cells[0].textContent;
                const price = parseFloat(cells[1].textContent);
                addItemToBill(name, price);
            }
        }
    }); 
    calculateChangeButton.addEventListener('click', function() {
        const amountPaid = parseFloat(document.getElementById('Amount-Paid').value);
        if (!isNaN(amountPaid) && amountPaid > 0) {
            const change = amountPaid - totalAmount;
            amountDisplay.textContent = amountPaid.toFixed(2);
            changeDisplay.textContent = change.toFixed(2);
            if (change < 0) {
                changeDisplay.style.color = 'red';
            } else {
                changeDisplay.style.color = 'green';
            }
            alert(`Amount Paid: RWF ${amountPaid.toFixed(2)}\nChange: RWF ${change.toFixed(2)}`);
        } else {
            alert('Please enter a valid amount paid.');
        }
    });
    clearAllButton.addEventListener('click', function() {
        billTableBody.innerHTML = `<tr>
                        <td colspan="6" class="placeholder-row fas fa-shopping-cart">  <br><br>   no item <br>added yet <br><br></td>
                    </tr>`;
        totalAmount = 0;
        updateTotal();
        itemCounter = 1;
        document.getElementById('Amount-Paid').value = '';
        amountDisplay.textContent = '0.00';
        changeDisplay.textContent = '0.00';
        changeDisplay.style.color = 'inherit';
    });
});
