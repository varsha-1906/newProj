//              //Mock data for products
//       const products = [
//       { id: 1, name: "Product 1", price: 10.99 },
//       { id: 2, name: "Product 2", price: 19.99 },
//          // Add more products as needed
//       ];
//       // Cart to store added items
//       var cart = [];
//       // Function to display products in the catalog
//       function displayCatalog() {
//          const catalogSection = document.querySelector('.catalog');
//       products.forEach(product => {
//              const productCard = document.createElement('div');
//       productCard.classList.add('product-card');
//       productCard.innerHTML = `
//       <h3>${product.name}</h3>
//       <p>$${product.price}</p>
//  <button onclick="addToCart(${product.id})">Add to Cart</button>
//     `;
//  catalogSection.appendChild(productCard);
//     });
//  }
//  // Function to add items to the cart
//  function addToCart(productId) {
//     const selectedProduct = products.find(product => product.id === productId);
//  cart.push(selectedProduct); // Add the selected product to the cart
//  updateCartDisplay();
//  }
//  // Function to update the cart display
//  function updateCartDisplay() {
//     const cartItemsContainer = document.querySelector('.cart-items');
//  cartItemsContainer.innerHTML = ''; // Clear the previous items in the cart
//     let totalAmount = 0;
//  cart.forEach(item => {
//         const cartItem = document.createElement('div');
//  cartItem.innerHTML = `<p>${item.name} - $${item.price}</p>`;
//  cartItemsContainer.appendChild(cartItem);
//  totalAmount += item.price;
//     });
//     const totalAmountDisplay = document.getElementById('totalAmount');
//  totalAmountDisplay.textContent = totalAmount.toFixed(2); // Update the total amount in the cart
//  }
//  // Function to handle the checkout process
//  function checkout() {
//     cart = []; // Clear the cart
//  updateCartDisplay();
//  alert('Thank you for your purchase!');
//  }
//  // Display the catalog when the page loads
//  window.onload = displayCatalog;
//  const form = document.getElementById('registrationForm');
//  form.addEventListener('submit', function (event) {
//  event.preventDefault();
//     if (validateForm()) {
//       //Submit the form
//  form.submit();
//     }
//  });
//  function validateForm() {
//     const username = document.getElementById('username').value;
//     const email = document.getElementById('email').value;
//     const password = document.getElementById('password').value;
//     const fullName = document.getElementById('fullName').value;
//     // Validation logic
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/;
//     if (username.length< 4) {
//  alert('Username must be at least 4 characters');
//         return false;
//     }
//     if (!emailRegex.test(email)) {
//  alert('Please enter a valid email address');
//         return false;
//     }
//     if (!passwordRegex.test(password)) {
//  alert('Password must contain at least 8 characters, including one uppercase letter, one lowercase letter, and one number');
//         return false;
//     }
//     if (fullName.split(' ').length< 2) {
//  alert('Please enter your full name');
//         return false;
//     }
//     return true;
//  }
//  // Function to validate login form
//  function validateLogin() {
//     const email= document.getElementById('email').value;
//     const password = document.getElementById('loginPassword').value;
//     if (email.trim() === '' || password.trim() === '') {
//       alert('Please enter both username and password.');
//       return false;
//     }
//    else
//     return true;
//    }  

// 🛍️ Mock product data
const products = [
    { id: 1, name: "Product 1", price: 10.99 },
    { id: 2, name: "Product 2", price: 19.99 }
];
let cart = [];

// 🧾 Display catalog
function displayCatalog() {
    const catalog = document.querySelector('.catalog');
    products.forEach(p => {
        catalog.innerHTML += `
      <div class="product-card">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
    });
}

// 🛒 Add product to cart
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

// 💰 Update cart and total
function updateCart() {
    const cartDiv = document.querySelector('.cart-items');
    const total = document.getElementById('totalAmount');
    cartDiv.innerHTML = '';
    let sum = 0;
    cart.forEach(i => {
        cartDiv.innerHTML += `<p>${i.name} - $${i.price}</p>`;
        sum += i.price;
    });
    total.textContent = sum.toFixed(2);
}

// ✅ Checkout
function checkout() {
    cart = [];
    updateCart();
    alert("Thank you for your purchase!");
}
window.onload = displayCatalog;
const form = document.getElementById('registrationForm');
 form.addEventListener('submit', function (event) {
 event.preventDefault();
    if (validateForm()) {
      //Submit the form
 form.submit();
    }
 });

// 🧍‍♀️ Register form validation
function validateForm(){
  const u = username.value.trim(),
        e = email.value.trim(),
        p = password.value.trim(),
        n = fullName.value.trim();

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const passOk = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/.test(p);

  if (u.length < 4) return alert("Username too short"), false;
  if (!emailOk) return alert("Invalid email"), false;
  if (!passOk) return alert("Weak password"), false;
  if (n.split(" ").length < 2) return alert("Enter full name"), false;
  alert("Registration successful!");
  return true;
}

// 🔑 Login validation
function validateLogin() {
  const e = email.value.trim(),
        p = loginPassword.value.trim();
  if (!e || !p) return alert("Enter email and password"), false;
  alert("Login successful!");
  return true;
}

// 🚀 Initialize
// window.onload = displayCatalog;
// const form = document.getElementById('registrationForm');
//  form.addEventListener('submit', function (event) {
//  event.preventDefault();
//     if (validateForm()) {
//       //Submit the form
//  form.submit();
//     }
//  });

// function validateForm() {
//     const username = document.getElementById('username').value;
//     const email = document.getElementById('email').value;
//     const password = document.getElementById('password').value;
//     const fullName = document.getElementById('fullName').value;
//     // Validation logic
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/;
//     if (username.length< 4) {
//  alert('Username must be at least 4 characters');
//         return false;
//     }
//     if (!emailRegex.test(email)) {
//  alert('Please enter a valid email address');
//         return false;
//     }
//     if (!passwordRegex.test(password)) {
//  alert('Password must contain at least 8 characters, including one uppercase letter, one lowercase letter, and one number');
//         return false;
//     }
//     if (fullName.split(' ').length< 2) {
//  alert('Please enter your full name');
//         return false;
//     }
//     return true;
//  }
//  // Function to validate login form
//  function validateLogin() {
//     const email= document.getElementById('email').value;
//     const password = document.getElementById('loginPassword').value;
//     if (email.trim() === '' || password.trim() === '') {
//       alert('Please enter both username and password.');
//       return false;
//     }
//    else
//     return true;
//    }  
 


