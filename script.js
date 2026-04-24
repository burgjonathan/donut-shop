const cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
  showPopup(`Added ${name} to cart!`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  document.getElementById('cart-count').textContent = cart.length;

  const list = document.getElementById('cart-items');
  list.innerHTML = '';

  cart.forEach((item, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${item.name} - $${item.price.toFixed(2)}</span>
      <button onclick="removeFromCart(${i})">✕</button>
    `;
    list.appendChild(li);
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById('cart-total').textContent = total.toFixed(2);
}

function toggleCart() {
  document.getElementById('cart-panel').classList.toggle('hidden');
}

function checkout() {
  if (cart.length === 0) {
    alert('Your cart is empty! Add something first 🍩');
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  alert(`🎉 Thanks for your order!\n\nTotal: $${total.toFixed(2)}\n\n(This is a demo — no real payment taken!)`);
  cart.length = 0;
  updateCart();
  toggleCart();
}

function showPopup(text) {
  const popup = document.createElement('div');
  popup.textContent = text;
  popup.style.cssText = `
    position: fixed;
    top: 100px;
    left: 50%;
    transform: translateX(-50%);
    background: #4a7c10;
    color: #fff;
    border: 4px solid #000;
    padding: 15px 30px;
    font-weight: bold;
    font-family: 'Courier New', monospace;
    box-shadow: 6px 6px 0 #000;
    z-index: 200;
    animation: fadeOut 1.5s forwards;
  `;
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 1500);
}

const style = document.createElement('style');
style.textContent = `
  @keyframes fadeOut {
    0% { opacity: 1; transform: translateX(-50%) translateY(0); }
    100% { opacity: 0; transform: translateX(-50%) translateY(-30px); }
  }
`;
document.head.appendChild(style);
