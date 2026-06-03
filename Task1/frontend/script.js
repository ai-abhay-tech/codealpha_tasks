const productsData = [

{
  name: "Laptop",
  description: "Gaming Laptop",
  price: 75000,
  image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
},

{
  name: "Phone",
  description: "Android Smartphone",
  price: 25000,
  image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},

{
  name: "Headphones",
  description: "Wireless Headphones",
  price: 3999,
  image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
},

{
  name: "Keyboard",
  description: "Mechanical Keyboard",
  price: 2999,
  image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
},

{
  name: "Mouse",
  description: "Gaming Mouse",
  price: 1499,
  image: "https://images.unsplash.com/photo-1527814050087-3793815479db"
},

{
  name: "Shoes",
  description: "Running Shoes",
  price: 2499,
  image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},

{
  name: "Camera",
  description: "DSLR Camera",
  price: 55000,
  image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
},

{
  name: "Watch",
  description: "Smart Watch",
  price: 4999,
  image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12"
},

{
  name: "Speaker",
  description: "Bluetooth Speaker",
  price: 1999,
  image: "https://images.unsplash.com/photo-1589003077984-894e133dabab"
},

{
  name: "Tablet",
  description: "Android Tablet",
  price: 18000,
  image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0"
}

];

// Create 50 Products Automatically

let allProducts = [];

for(let i = 0; i < 5; i++){

  allProducts = [...allProducts, ...productsData];

}

const productsContainer = document.getElementById("products");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

updateCartCount();

displayProducts(allProducts);

// Display Products

function displayProducts(products){

  productsContainer.innerHTML = "";

  products.forEach((product) => {

    productsContainer.innerHTML += `
    
    <div class="card">

      <img src="${product.image}" alt="">

      <div class="card-content">

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <div class="price">₹${product.price}</div>

        <button onclick='addToCart(${JSON.stringify(product)})'>
          Add To Cart
        </button>

      </div>

    </div>
    
    `;
  });

}

// Add To Cart

function addToCart(product){

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert(product.name + " added to cart");

}

// Update Cart Count

function updateCartCount(){

  document.querySelector(".cart span").innerText =
    `Cart (${cart.length})`;

}

// Cart Click

document.querySelector(".cart").addEventListener("click", () => {

  const cartSidebar = document.querySelector(".cart-sidebar");

  const cartItems = document.querySelector(".cart-items");

  cartItems.innerHTML = "";

  if(cart.length === 0){

    cartItems.innerHTML = `
      <p class="empty-cart">Your Cart is Empty</p>
    `;

  } else {

    cart.forEach((item) => {

      cartItems.innerHTML += `

      <div class="cart-item">

        <img src="${item.image}">

        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
        </div>

      </div>

      `;

    });

  }

  cartSidebar.classList.add("active");

});



// Login Button

// Open Login Modal

document.querySelector(".login-btn")
.addEventListener("click", () => {

  document.querySelector(".login-modal")
    .classList.add("show-login");

});


// Close Login Modal

document.addEventListener("click", function(e){

  if(e.target.classList.contains("close-login")){

    document.querySelector(".login-modal")
      .classList.remove("show-login");

  }

});

// Login Form

document.querySelector(".login-form")
.addEventListener("submit", (e) => {

  e.preventDefault();

  const email =
    document.querySelector("#email").value;

  const password =
    document.querySelector("#password").value;

  if(email && password){

    alert("Login Successful");

    document.querySelector(".login-modal")
      .classList.remove("show-login");

  } else {

    alert("Please Fill All Details");

  }

});

// Search Functionality

const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", () => {

  const searchValue = searchInput.value.toLowerCase();

  const filteredProducts = allProducts.filter((product) => {

    return (
      product.name.toLowerCase().includes(searchValue) ||
      product.description.toLowerCase().includes(searchValue)
    );

  });

  displayProducts(filteredProducts);

});

// Open Cart

document.querySelector(".cart").addEventListener("click", () => {

  const cartSidebar = document.querySelector(".cart-sidebar");

  const cartItems = document.querySelector(".cart-items");

  cartItems.innerHTML = "";

  if(cart.length === 0){

    cartItems.innerHTML = `
      <p class="empty-cart">Your Cart is Empty</p>
    `;

  } else {

    cart.forEach((item,index) => {

      cartItems.innerHTML += `

      <div class="cart-item">

        <img src="${item.image}">

        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
        </div>

      </div>

      `;

    });

  }

  cartSidebar.classList.add("active");

});

// Close Cart

document.addEventListener("click", function(e){

  if(e.target.classList.contains("close-cart")){

    document.querySelector(".cart-sidebar")
      .classList.remove("active");

  }

});