const products = [
    { id: 1, name: "Original blend 200g", price: 500},
    { id: 2, name: "Original blend 500g", price: 900},
    { id: 3, name: "Special blend 200g", price: 700},
    { id: 4, name: "Special blend 500g", price: 1200} 
];

const purchases = [];

function add() {
    const targetId = parseInt(document.getElementById("product").value);
    const quantity = parseInt(document.getElementById("number").value);

    // Validation moved INSIDE the function
    if (!targetId || !quantity) {
        window.alert("Please select a product and quantity.");
        return;
    }

    // Logic moved INSIDE the function
    const product = products.find(item => item.id === targetId);
    
    const purchase = {
        product: product,
        quantity: quantity,
        subtotal: product.price * quantity 
    };

    // Add to global purchase array
    purchases.push(purchase);
    
    // Popup display
    window.alert(`${product.name}\n\n Price: ${product.price}yen \n\n Quantity: ${quantity}`);
} // <--- CORRECT: Function closes here

function calc() {
    let sum = 0;
    let message = "";

    for(let i = 0; i < purchases.length; i++) {
        const order = purchases[i];
        sum += order.subtotal;
        // Add to the display message
        message += `${order.product.name} x ${order.quantity}: ${order.subtotal}yen\n`;
    }
    
    let shippingCost = 0;
    
    if (sum == 0) {
        window.alert("No items purchased.");
        return;
    } else if (sum < 2000) {
        shippingCost = 500;
    } else if (sum < 3000) {
        shippingCost = 250;
    } else {
        shippingCost = 0;
    }

    const total = sum + shippingCost;
    
    // Final output message for total button
    message += `\nSubtotal: ${sum}yen\nShipping: ${shippingCost}yen\nTotal: ${total}yen`;

    window.alert(message);
}