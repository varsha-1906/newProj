// // Sample Products
// const products = [
//   { id:1, title:"White T-Shirt", price:499, img:"https://picsum.photos/seed/p1/400/300" },
//   { id:2, title:"Denim Jacket", price:1999, img:"https://picsum.photos/seed/p2/400/300" },
//   { id:3, title:"Running Shoes", price:3499, img:"https://picsum.photos/seed/p3/400/300" },
//   { id:4, title:"Leather Wallet", price:899, img:"https://picsum.photos/seed/p4/400/300" }
// ];

// // Cart data
// let cart = JSON.parse(localStorage.getItem("cart") || "{}");

// function renderProducts() {
//   const grid = document.getElementById("productGrid");
//   if (!grid) return;
//   grid.innerHTML = products.map(p => `
//     <div class='card'>
//       <img src='${p.img}' alt='${p.title}'>
//       <div class='card-body'>
//         <h3>${p.title}</h3>
//         <p class='desc'>Stylish and comfortable.</p>
//         <div class='card-foot'>
//           <span>₹${p.price}</span>
//           <button class='btn' onclick='addToCart(${p.id})'>Add</button>
//         </div>
//       </div>
//     </div>`).join('');
// }

// function addToCart(id) {
//   cart[id] = (cart[id] || 0) + 1;
//   updateCart();
//   alert("Added to cart!");
// }

// function updateCart() {
//   localStorage.setItem("cart", JSON.stringify(cart));
//   const countEl = document.getElementById("cartCount");
//   const itemsEl = document.getElementById("cartItems");
//   const totalEl = document.getElementById("cartTotal");

//   if (countEl) countEl.textContent = Object.values(cart).reduce((a,b) => a+b,0);

//   if (itemsEl) {
//     let total = 0;
//     itemsEl.innerHTML = Object.entries(cart).map(([id, qty]) => {
//       const p = products.find(x => x.id == id);
//       total += p.price * qty;
//       return `<div class='cart-row'>
//                 <div class='cart-left'>
//                   <img src='${p.img}'><div>${p.title}<br>₹${p.price}</div>
//                 </div>
//                 <div>
//                   <input type='number' value='${qty}' min='1' onchange='changeQty(${id}, this.value)'>
//                   <button class='btn' onclick='removeFromCart(${id})'>X</button>
//                 </div>
//               </div>`;
//     }).join('');
//     if (totalEl) totalEl.textContent = total;
//   }
// }

// function changeQty(id, val) {
//   cart[id] = parseInt(val) || 1;
//   updateCart();
// }

// function removeFromCart(id) {
//   delete cart[id];
//   updateCart();
// }

// function showCart() {
//   const cartPage = document.getElementById("cartPage");
//   const catalogPage = document.getElementById("catalogPage");
//   if (cartPage && catalogPage) {
//     catalogPage.style.display = "none";
//     cartPage.style.display = "block";
//   }
//   updateCart();
// }

// function login() {
//   const email = document.getElementById("loginEmail").value;
//   const password = document.getElementById("loginPassword").value;
//   alert(`Logged in as ${email} (demo only)`);
//   window.location = "index.html";
// }

// function register() {
//   const name = document.getElementById("regName").value;
//   const email = document.getElementById("regEmail").value;
//   const password = document.getElementById("regPassword").value;
//   alert(`Registered ${name} (demo only)`);
//   window.location = "login.html";
// }

// // Initial render
// renderProducts();
// updateCart();

//  const products = [
//     { id: 1, name: "Product 1", price: 10.99 },
//     { id: 2, name: "Product 2", price: 19.99 },
//     { id: 2, name: "Product 3", price: 39.99 },
//        // Add more products as needed
//     ];
//     // Cart to store added items
//     var cart = [];
//     // Function to display products in the catalog
//     function displayCatalog() {
//        const catalogSection = document.querySelector('.catalog');
//     products.forEach(product => {   
//            const productCard = document.createElement('div');
//     productCard.classList.add('product-card');
//     productCard.innerHTML = `
//      <h3>${product.name}</h3>
//  <p>$${product.price}</p>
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
//   // Display the catalog when the page loads
//   window.onload = displayCatalog;

const products = [
  { id: 1, name: "Product 1", price: 10.99 },
  { id: 2, name: "Product 2", price: 19.99 },
  { id: 3, name: "Product 3", price: 39.99 }
];

let cart = [];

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

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCart();
}

function updateCart() {
  const list = document.querySelector('.cart-items');
  list.innerHTML = cart.map(i => `<p>${i.name} - $${i.price}</p>`).join('');
  document.getElementById('totalAmount').textContent =
    cart.reduce((sum, i) => sum + i.price, 0).toFixed(2);
}

function checkout() {
  cart = [];
  updateCart();
  alert('Thank you for your purchase!');
}

window.onload = displayCatalog;

