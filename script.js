alert("Welcome To Dilip Restaurant!");

let count = 0;

function addToCart(item) {
    count++;

    document.getElementById("cart").innerHTML = "🛒 Cart: " + count;

    alert(item + " Added to Cart!");
}