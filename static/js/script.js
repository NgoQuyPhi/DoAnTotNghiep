//render products
function renderProducts(productsToRender) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image"/>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart-btn" onclick="AddToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}
// Filter functionality 
function filterProducts(category) {
    currentFilter = category;
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const filtered = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    renderProducts(filtered);
}
// Search functionality
document.getElementById('searchInput').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) &&
        (currentFilter === 'all' || p.category === currentFilter)
    );
    renderProducts(filtered);
});

fetch('/products')
.then(response => response.json())
.then(data => {
    window.products = data;
    renderProducts(products);
  })
.catch(error => console.error('Error fetching products:', error));

let cartItems = [];
let totalItems = 0;
let totalPrice = 0; 

fetch('/cart')
  .then(response => {
    if (!response.ok) {
      throw new Error('Failed to fetch cart data');
    }
    return response.json();
  })
  .then(data => {
    console.log('Cart data from server:', data);

    // Kiểm tra và chuẩn hóa dữ liệu
    if (!data.cart || !Array.isArray(data.cart.items)) {
      throw new Error('Invalid cart structure');
    }

    cartItems = data.cart.items.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image
    }));

    updateCart(cartItems);
  })
  .catch(error => {
    console.error('Error loading cart:', error);
  });

//toggle cart panel
const panel = document.getElementById('cartPanel');
const overlay = document.getElementById('overlay');
const userPanel = document.getElementById('userPanel');
overlay.addEventListener('click', () => {
    hideCart();
    hideUserPanel();
});
function toggleCart() {  
    panel.classList.toggle('show');
    overlay.classList.toggle('show');
}
// Hide cart panel
function hideCart() {
    panel.classList.remove('show');
    overlay.classList.remove('show');
}
function toggleUserPanel() {
    userPanel.classList.toggle('show');
    overlay.classList.toggle('show');
}
function hideUserPanel() {
    userPanel.classList.remove('show');
    overlay.classList.remove('show');
}
//render cart items
function renderCartItems(cartItems) {
    const cartList = document.getElementById('cartItems');
    cartList.innerHTML = '';
    if (cartItems.length === 0) {
        cartList.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
        return;
    }
    cartItems.forEach(item => {
        const i = document.createElement('div');
        i.className = 'cart-item';
        i.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="item-image">
        <div class="item-details">
            <div class="item-name">${item.name}</div>
            <div class="item-price">$${item.price.toFixed(2)}</div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
            </div>
        </div>`
        cartList.appendChild(i);
    });
}
// Update cart
function updateCart(CartItems) {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartBadge = document.getElementById('cartBadge');
    const cartTotal = document.getElementById('totalPrice');

    cartItemsContainer.innerHTML = '';
    totalItems = 0;
    totalPrice = 0; 
    CartItems.forEach(item => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;
    });

    cartBadge.textContent = totalItems;
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
    renderCartItems(CartItems);

}
//add to cart
function AddToCart(productId) {
  // Giả sử bạn có danh sách sản phẩm toàn cục
  const product = products.find(p => p.id === productId);
  if (!product) {
    console.error('Product not found:', productId);
    return;
  }

  // Kiểm tra xem sản phẩm đã có trong giỏ chưa
  const existingItem = cartItems.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
    fetch('/cart/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
            },
        body: JSON.stringify({
            existingitem : true,
            item : existingItem
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('Server response:', data);
        })
        .catch(error => {
            console.error('Error sending data:', error);
        });
  } else {
    cartItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image, // nếu có ảnh
      quantity: 1
    });

    //send data to server
    fetch('/cart/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
            },
        body: JSON.stringify({
            existingitem : false,
            item : product
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('Server response:', data);
        })
        .catch(error => {
            console.error('Error sending data:', error);
        });
  }

  // Cập nhật giao diện giỏ hàng
  updateCart(cartItems);

  const notification = document.getElementById('notification');
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}
//update quantity
function updateQuantity(prodId, num) {
  const item = cartItems.find(p => p.id === prodId);
  if (!item) {
    console.warn('Product not found in cart:', prodId);
    return;
  }

  fetch('/cart/update', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
            },
        body: JSON.stringify({
            productid: prodId,
            quantity: num,
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('Server response:', data);
        })
        .catch(error => {
            console.error('Error sending data:', error);
        });

  item.quantity += num;

  // Nếu số lượng <= 0 thì xóa khỏi giỏ hàng
  if (item.quantity <= 0) {
    removeItem(prodId)
  }

  updateCart(cartItems);
}
//remove item
function removeItem(prodId) {
  // Lọc ra các sản phẩm không có id trùng với prodId
  cartItems = cartItems.filter(item => item.id !== prodId);
  fetch('/cart/remove', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
            },
        body: JSON.stringify({
            productid:prodId
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log('Server response:', data);
        })
        .catch(error => {
            console.error('Error sending data:', error);
        });

  // Cập nhật lại giao diện giỏ hàng
  updateCart(cartItems);
}