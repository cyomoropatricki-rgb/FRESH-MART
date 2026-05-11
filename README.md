# Fresh Mart - Billing Calculator

A simple and user-friendly web-based billing calculator application for Fresh Mart store. This application helps manage shopping items, calculate totals, and compute change for transactions.

## Features

- **Add Items**: Add items to the bill with custom name, price, and quantity
- **Preset Items**: Quick selection from available items (Bread, Milk, Rice, Sugar, Oil)
- **Bill Management**: View all added items in a formatted bill table
- **Remove Items**: Remove individual items from the bill
- **Change Calculation**: Calculate change when customer pays with an amount
- **Clear All**: Clear all items and reset the bill
- **Real-time Totals**: Automatic total amount calculation as items are added/removed

## Files

- **FRESH-MART.HTML** - Main HTML structure and markup
- **FRESH-MART.CSS** - Styling and layout
- **FRESH-MART.JS** - JavaScript functionality and event handling

## Getting Started

1. Open `FRESH-MART.HTML` in a web browser
2. The application will load with a clean bill

## How to Use

### Adding Items

1. **Custom Items**: 
   - Enter the item name in the "Item Name" field
   - Enter the price in RWF (Rwandan Franc)
   - Specify the quantity
   - Click "Add Item"

2. **Preset Items**:
   - Click on any item from the "Available Items" table to add it directly

### Calculating Change

1. Enter the amount paid in the "Amount Paid" field
2. Click "Calculate Change" button
3. The change will be displayed (green if positive, red if insufficient payment)

### Managing the Bill

- Click "Remove" button next to any item to delete it from the bill
- Click "Clear all" to reset the entire bill and start fresh

## Currency

All prices and amounts are in **RWF** (Rwandan Franc)

## Browser Requirements

- Modern web browser with JavaScript enabled
- Works on desktop and mobile devices

## Default Available Items

| Item | Price (RWF) |
|------|------------|
| Bread | 800 |
| Milk | 1200 |
| Rice | 2000 |
| Sugar | 1500 |
| Oil | 2500 |
