// Product Database
const products = [
  { id: 1, name: "Premium Watch", price: 299.99, category: "Watches", image: "watch" },
  { id: 2, name: "Designer Bag", price: 349.99, category: "Bags", image: "bag" },
  { id: 3, name: "Designer Sunglasses", price: 199.99, category: "Accessories", image: "sunglasses" },
  { id: 4, name: "Leather Wallet", price: 129.99, category: "Accessories", image: "wallet" },
  { id: 5, name: "Gold Necklace", price: 449.99, category: "Jewelry", image: "necklace" },
  { id: 6, name: "Diamond Ring", price: 599.99, category: "Jewelry", image: "ring" },
  { id: 7, name: "Luxury Watch", price: 799.99, category: "Watches", image: "luxury-watch" },
  { id: 8, name: "Leather Shoes", price: 249.99, category: "Accessories", image: "shoes" },
]

// Cart Management
let cart = JSON.parse(localStorage.getItem("cart")) || []

function updateCartCount() {
  const cartCount = document.querySelectorAll(".cart-count")
  const count = cart.reduce((total, item) => total + item.quantity, 0)
  cartCount.forEach((el) => (el.textContent = count))
}

function addToCart(name, price) {
  const existingItem = cart.find((item) => item.name === name)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({ name, price, quantity: 1 })
  }

  localStorage.setItem("cart", JSON.stringify(cart))
  updateCartCount()

  // Show notification
  showNotification(`${name} added to cart!`)
}

function removeFromCart(name) {
  cart = cart.filter((item) => item.name !== name)
  localStorage.setItem("cart", JSON.stringify(cart))
  updateCartCount()
  displayCart()
}

function updateQuantity(name, quantity) {
  const item = cart.find((item) => item.name === name)
  if (item) {
    item.quantity = Math.max(1, quantity)
    localStorage.setItem("cart", JSON.stringify(cart))
    updateCartCount()
    displayCart()
  }
}

function showNotification(message) {
  const notification = document.createElement("div")
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideInRight 0.5s ease-out;
    `
  notification.textContent = message
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideOutRight 0.5s ease-out"
    setTimeout(() => notification.remove(), 500)
  }, 3000)
}

// Display Cart
function displayCart() {
  const cartItemsContainer = document.getElementById("cartItems")
  if (!cartItemsContainer) return

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 40px; color: #999;">Your cart is empty</p>'
    updateCartSummary()
    return
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23d4a574' width='100' height='100'/%3E%3C/svg%3E" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button onclick="updateQuantity('${item.name}', ${item.quantity - 1})">-</button>
                        <input type="number" value="${item.quantity}" readonly>
                        <button onclick="updateQuantity('${item.name}', ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart('${item.name}')">Remove</button>
                </div>
            </div>
        </div>
    `,
    )
    .join("")

  updateCartSummary()
}

function updateCartSummary() {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const shipping = cart.length > 0 ? 10 : 0
  const tax = subtotal * 0.1
  const total = subtotal + shipping + tax

  const subtotalEl = document.getElementById("subtotal")
  const shippingEl = document.getElementById("shipping")
  const taxEl = document.getElementById("tax")
  const totalEl = document.getElementById("total")

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`
  if (shippingEl) shippingEl.textContent = `$${shipping.toFixed(2)}`
  if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`
}

// Display Checkout
function displayCheckout() {
  const checkoutItemsContainer = document.getElementById("checkoutItems")
  if (!checkoutItemsContainer) return

  checkoutItemsContainer.innerHTML = cart
    .map(
      (item) => `
        <div class="checkout-item">
            <span>${item.name} x${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `,
    )
    .join("")

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + 10 + tax

  const checkoutSubtotal = document.getElementById("checkoutSubtotal")
  const checkoutTax = document.getElementById("checkoutTax")
  const checkoutTotal = document.getElementById("checkoutTotal")

  if (checkoutSubtotal) checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`
  if (checkoutTax) checkoutTax.textContent = `$${tax.toFixed(2)}`
  if (checkoutTotal) checkoutTotal.textContent = `$${total.toFixed(2)}`
}

// Display Products
function displayProducts(productsToDisplay = products) {
  const productsGrid = document.getElementById("productsGrid")
  if (!productsGrid) return

  productsGrid.innerHTML = productsToDisplay
    .map(
      (product) => `
        <div class="product-card">
            <div class="product-image">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23e8d5c4' width='300' height='300'/%3E%3Ccircle cx='150' cy='150' r='80' fill='%23c9a876'/%3E%3C/svg%3E" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="btn btn-small" onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
            </div>
        </div>
    `,
    )
    .join("")
}

// Filter Products
function filterProducts() {
  const searchInput = document.getElementById("searchInput")
  const priceSlider = document.querySelector(".price-slider")
  const checkboxes = document.querySelectorAll('.filter-group input[type="checkbox"]')

  let filtered = products

  // Search filter
  if (searchInput) {
    const searchTerm = searchInput.value.toLowerCase()
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(searchTerm))
  }

  // Price filter
  if (priceSlider) {
    const maxPrice = Number.parseFloat(priceSlider.value)
    document.getElementById("priceValue").textContent = maxPrice
    filtered = filtered.filter((p) => p.price <= maxPrice)
  }

  // Category filter
  const selectedCategories = Array.from(checkboxes)
    .filter((cb) => cb.checked)
    .map((cb) => cb.parentElement.textContent.trim())

  if (selectedCategories.length > 0) {
    filtered = filtered.filter((p) => selectedCategories.includes(p.category))
  }

  displayProducts(filtered)
}

// Sort Products
function sortProducts(sortBy) {
  const sorted = [...products]

  switch (sortBy) {
    case "price-low":
      sorted.sort((a, b) => a.price - b.price)
      break
    case "price-high":
      sorted.sort((a, b) => b.price - a.price)
      break
    case "newest":
      sorted.reverse()
      break
  }

  displayProducts(sorted)
}

// Handle Checkout
function handleCheckout(event) {
  event.preventDefault()

  if (cart.length === 0) {
    alert("Your cart is empty!")
    return
  }

  showNotification("Order placed successfully!")
  cart = []
  localStorage.setItem("cart", JSON.stringify(cart))
  updateCartCount()

  setTimeout(() => {
    window.location.href = "index.html"
  }, 2000)
}

// Handle Newsletter
function handleNewsletter(event) {
  event.preventDefault()
  showNotification("Thank you for subscribing!")
  event.target.reset()
}

// Handle Contact Form
function handleContactForm(event) {
  event.preventDefault()
  showNotification("Message sent successfully! We'll get back to you soon.")
  event.target.reset()
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount()

  // Load products on products page
  if (document.getElementById("productsGrid")) {
    displayProducts()
  }

  // Load cart on cart page
  if (document.getElementById("cartItems")) {
    displayCart()
  }

  // Load checkout on checkout page
  if (document.getElementById("checkoutItems")) {
    displayCheckout()
  }
})
