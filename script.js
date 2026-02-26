let cart = [];
let total = 0;

function addItem(name, price) {
  cart.push({name, price});
  total += price;
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ₱${item.price}`;
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.style.backgroundColor = '#f44336';
    removeBtn.style.marginLeft = '10px';
    removeBtn.onclick = () => removeItem(index);
    li.appendChild(removeBtn);
    cartItems.appendChild(li);
  });
  document.getElementById('total').textContent = total;
}

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  if(cart.length === 0) {
    alert('Cart is empty!');
    return;
  }
  alert(`Total payment: ₱${total}\nThank you for your purchase!`);
  cart = [];
  total = 0;
  updateCart();
}