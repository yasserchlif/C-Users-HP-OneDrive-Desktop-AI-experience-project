// Smooth scroll to products
function scrollToProducts() {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Mini cart
let cartItems = [];
function addToCart(productName) {
  cartItems.push(productName);
  alert(`Added ${productName} to cart 🌌`);
  console.log(cartItems);
}

// Example of glow effect on hover (optional)
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => btn.style.boxShadow = '0 0 15px #FF4F79');
  btn.addEventListener('mouseleave', () => btn.style.boxShadow = 'none');
});
