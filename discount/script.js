function calculateDiscount() {
    let amount = document.getElementById("amount").value;
    let result = document.getElementById("result");

    if (amount === "" || amount <= 0) {
        result.innerHTML = "❌ Please enter a valid amount!";
    } 
    else if (amount > 1000) {
        let discount = amount * 0.20;
        let finalPrice = amount - discount;
        result.innerHTML = `
        🎉 20% Discount Applied! <br>
        Discount: ₹${discount} <br>
        Final Price: ₹${finalPrice}`;
    } 
    else if (amount > 500) {
        let discount = amount * 0.10;
        let finalPrice = amount - discount;
        result.innerHTML = `
        🥳 10% Discount Applied! <br>
        Discount: ₹${discount} <br>
        Final Price: ₹${finalPrice}`;
    } 
    else {
        result.innerHTML = `
        😐 No Discount Available <br>
        Final Price: ₹${amount}`;
    }
}
