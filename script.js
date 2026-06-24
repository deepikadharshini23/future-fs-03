
console.log("Cake World Website Loaded Successfully");
let selectedPrice = 0;
let cart =
    JSON.parse(localStorage.getItem("cakeCart"))
    || [];

let total = 0;

cart.forEach(item => {
    total += item.price * item.quantity;
});

let currentProduct = "";
let currentPrice = 0;
function updatePrice(){

    selectedPrice =
        parseInt(
            document.getElementById("cakeSize").value
        );

    updateTotal();
}
if(document.getElementById("cartItems")){
    displayCart();
}
updateCartBadge();

function showOrderForm(product, price){

    alert("Button Clicked");

    currentProduct = product;
    currentPrice = price;
    selectedPrice = price;

    document.getElementById("orderSection").style.display = "block";

    document.getElementById("productName").innerText = product;

    updateTotal();
}

function updateTotal(){

    let qty =
        document.getElementById("quantity").value;

    let addonCost = 0;

    if(document.getElementById("snow").checked){
        addonCost += 30;
    }

    if(document.getElementById("sparkler").checked){
        addonCost += 20;
    }

    let total =
        (selectedPrice * qty) + addonCost;

    if(total >= 199){
        document.getElementById("deliveryInfo").innerHTML =
            "🚚 Free Delivery";
    }else{
        document.getElementById("deliveryInfo").innerHTML =
            "🚚 Delivery Charge ₹40";
    }

    document.getElementById("totalPrice").innerHTML =
        "Total: ₹" + total;
}

function confirmOrder(){

    let qty =
        document.getElementById("quantity").value;

    let payment =
        document.getElementById("payment").value;

    let cakeSize =
    document.getElementById("cakeSize")
    .options[
        document.getElementById("cakeSize").selectedIndex
    ].text;

    let addonCost = 0;
    let addons = [];

    if(document.getElementById("topper").checked){
        addons.push("Happy Birthday Topper");
    }

    if(document.getElementById("candle").checked){
        addons.push("Birthday Candle");
    }

    if(document.getElementById("snow").checked){
        addons.push("Snow Spray Bottle");
        addonCost += 30;
    }

    if(document.getElementById("sparkler").checked){
        addons.push("Sparkling Candle");
        addonCost += 20;
    }

    let total =
        (selectedPrice * qty) + addonCost;

    let delivery =
        total >= 199
        ? "Free Delivery"
        : "Delivery Charge ₹40";

    let message =
        "Hello Cake World!%0A%0A" +
        "Product: " + currentProduct + "%0A" +
        "Size: " + cakeSize + "%0A" +
        "Quantity: " + qty + "%0A" +
        "Payment Method: " + payment + "%0A" +
        "Add-ons: " + addons.join(", ") + "%0A" +
        "Total: ₹" + total + "%0A" +
        delivery;

    window.open(
        "https://wa.me/918886768745?text=" + message,
        "_blank"
    );
}

function searchProducts(){

    let input =
        document.getElementById("searchInput")
        .value.toLowerCase();

    let cards =
        document.querySelectorAll(".card");

    cards.forEach(card => {

        let product =
            card.querySelector("h3")
            .innerText.toLowerCase();

        if(product.includes(input)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });
}


function addToCart(product, price){

     alert("Add To Cart Clicked");

     let qty = prompt("Enter Quantity", "1");

     if(qty === null) return;

     let size ="Regular";


    cart.push({
        product: product,
        size:size,
        price: price,
        quantity: parseInt(qty)
    });
    localStorage.setItem(
    "cakeCart",
    JSON.stringify(cart)
);

    total += price*qty;

    displayCart();
    updateCartBadge();
}
function displayCart(){

    let cartItems =
        document.getElementById("cartItems");

        if(!cartItems){
            return;
        }

    cartItems.innerHTML = "";

    cart.forEach((item,index) => {

        cartItems.innerHTML +=
        "<li>" +
        item.product +
        " [" + item.size + "] " +
        " x " +
        item.quantity +
        " = ₹" +
        (item.price * item.quantity) +

        ' <button onclick="removeFromCart(' +
        index +
        ')">❌</button>' +

        "</li>";

    });

    let itemCount = 0;
    

    cart.forEach(item => {
        itemCount += item.quantity;
    });

   let badge =
    document.getElementById("cartCount");

  if(badge){
    badge.innerHTML = itemCount;
   }


    let delivery =
        total > 100
        ? " (🚚 Free Delivery)"
        : " (+ ₹40 Delivery)";

    let cartTotal =
    document.getElementById("cartTotal");

  if(cartTotal){
     cartTotal.innerHTML =
        "Total: ₹" + total + delivery;
}
}
function removeFromCart(index){

    total -=
        cart[index].price *
        cart[index].quantity;

    cart.splice(index,1);
    localStorage.setItem(
       "cakeCart",
       JSON.stringify(cart)
);

    displayCart();
    updateCartBadge();
}

function checkoutCart(){

    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("checkoutSection")
        .style.display = "block";
}

function placeCartOrder(){

    let name =
        document.getElementById("customerName").value;

    let phone =
        document.getElementById("customerPhone").value;

    let address =
        document.getElementById("customerAddress").value;

    let payment =
        document.getElementById("cartPayment").value;
    let addonCost = 0;
let addons = [];

if(document.getElementById("cartTopper").checked){
    addons.push("Happy Birthday Topper");
}

if(document.getElementById("cartCandle").checked){
    addons.push("Birthday Candle");
}

if(document.getElementById("cartSnow").checked){
    addons.push("Snow Spray");
    addonCost += 30;
}

if(document.getElementById("cartSparkler").checked){
    addons.push("Sparkling Candle");
    addonCost += 20;
}

    if(name === "" || phone === "" || address === ""){
        alert("Please fill all details");
        return;
    }

    let items = "";

    cart.forEach(item => {

    items +=
        item.product +
        " [" + item.size + "] " +
        " x " +
        item.quantity +
        " = ₹" +
        (item.price * item.quantity) +
        "%0A";

    });

    let finalTotal = total + addonCost;

    let delivery =
        finalTotal >= 199
        ? "Free Delivery"
        : "Delivery Charge ₹40";
    let cakeMessage =
        document.getElementById("cartCakeMessage").value;

    let message =
    "🎂 Cake World Order%0A%0A" +

    "Customer Name: " + name + "%0A" +
    "Phone: " + phone + "%0A" +
    "Address: " + address + "%0A" +
    "Payment Method: " + payment + "%0A%0A" +

    "Items Ordered:%0A" +
    items + "%0A" +

    "Message On Cake: " +
    cakeMessage + "%0A" +

    "Add-ons: " +
    addons.join(", ") + "%0A%0A" +

    "Total Amount: ₹" +
    finalTotal + "%0A" +

    "Delivery: " +
    delivery;

    window.open(
        "https://wa.me/918886768745?text=" + message,
        "_blank"
    );
     alert(
        "✅ Order request sent successfully!\n\nCake World will contact you shortly to confirm your order."
    );
}
function updatePrice(){

    selectedPrice =
        parseInt(
            document.getElementById("cakeSize").value
        );

    updateTotal();
}
function addCakeToCart(product,sizeId){

    let select =
        document.getElementById(sizeId);

    let price =
        parseInt(select.value);

    let size =
        select.options[select.selectedIndex].text;

    let qty =
        prompt("Enter Quantity","1");

    if(qty === null) return;

    cart.push({
        product: product,
        size: size,
        price: price,
        quantity: parseInt(qty)
    });

   
    localStorage.setItem(
    "cakeCart",
    JSON.stringify(cart)
   );
 total += price * qty;

    displayCart();
    updateCartBadge();
}
function orderCakeNow(product,sizeId){

    let select =
        document.getElementById(sizeId);

    let price =
        parseInt(select.value);

    selectedPrice = price;

    currentProduct = product;

    document.getElementById("orderSection")
        .style.display = "block";

    document.getElementById("productName")
        .innerHTML =
        product + " - " +
        select.options[select.selectedIndex].text;

    updateTotal();
}
function updateCartBadge(){

    let cart =
        JSON.parse(localStorage.getItem("cakeCart"))
        || [];

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    let badge =
        document.getElementById("cartCount");

    if(badge){
        badge.innerHTML = count;
    }
}

updateCartBadge();


    window.onload = function(){

    cart =
        JSON.parse(localStorage.getItem("cakeCart"))
        || [];

    total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    if(document.getElementById("cartItems")){
        displayCart();
    }
    displayCart();
    updateCartBadge();
};