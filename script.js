let cart = JSON.parse(localStorage.getItem('cart')) || [];

function changeImage(imageSrc, productId) {
    document.getElementById(`main-image-${productId}`).src = imageSrc;
}

function increaseQuantity(productId) {
    const quantityInput = document.getElementById(`quantity-${productId}`);
    quantityInput.value = parseInt(quantityInput.value) + 1;
}

function decreaseQuantity(productId) {
    const quantityInput = document.getElementById(`quantity-${productId}`);
    if (parseInt(quantityInput.value) > 1) {
        quantityInput.value = parseInt(quantityInput.value) - 1;
    }
}

function addToCart(productId) {
    const quantity = parseInt(document.getElementById(`quantity-${productId}`).value);
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            brand: product.brand,
            price: product.currentPrice,
            quantity: quantity,
            image: product.images[0]
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} has been added to your bag!`);
}

function updateCartCount() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBadge = document.getElementById('cart-count');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = cartCount > 0 ? 'inline-block' : 'none';
    }
}

function searchProducts() {
    const searchInput = document.getElementById('search-input').value.toLowerCase();
    const container = document.getElementById('product-container');
    container.innerHTML = '';

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchInput) ||
        product.brand.toLowerCase().includes(searchInput)
    );

    if (filteredProducts.length === 0) {
        container.innerHTML = '<p class="no-results">No products found.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-gallery">
                <img id="main-image-${product.id}" src="${product.images[0]}" alt="${product.name}">
                <div class="thumbnails">
                    ${product.images.map(img => `
                        <img onclick="changeImage('${img}', '${product.id}')" src="${img}" alt="Thumbnail">
                    `).join('')}
                </div>
            </div>
            <h3>${product.name}</h3>
            <p class="brand">${product.brand}</p>
            <p class="price">
                <span class="current-price">$${product.currentPrice}</span>
                ${product.oldPrice ? `<span class="old-price">$${product.oldPrice}</span>` : ''}
                ${product.discount ? `<span class="discount">${product.discount}% OFF</span>` : ''}
            </p>
            <p class="description">${product.description}</p>
            <div class="ratings">
                ${'⭐'.repeat(Math.floor(product.rating))} <p>Rated ${product.rating}/5 (${product.reviews} reviews)</p>
            </div>
            <div class="quantity-selector">
                <button onclick="decreaseQuantity('${product.id}')">-</button>
                <input type="number" id="quantity-${product.id}" value="1" min="1">
                <button onclick="increaseQuantity('${product.id}')">+</button>
            </div>
            <button class="add-to-cart" onclick="addToCart('${product.id}')">Add to Bag</button>
            <div class="promotion">
                <h3>Limited-Time Offer!</h3>
                <p>Get an additional 10% off your first purchase when you sign up for our newsletter.</p>
                <button class="promo-btn" onclick="subscribeNewsletter()">Sign Up Now</button>
            </div>
        `;
        container.appendChild(productCard);
    });
}

function subscribeNewsletter() {
    const email = document.getElementById('newsletter-email').value;
    if (email) {
        alert('Thank you for subscribing to our newsletter!');
        document.getElementById('newsletter-email').value = '';
    } else {
        alert('Please enter a valid email address.');
    }
}

function submitForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    if (name && email && message) {
        alert('Thank you for your message! We will get back to you soon.');
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('message').value = '';
    } else {
        alert('Please fill out all fields.');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('product-container')) {
        searchProducts();
    }
    updateCartCount();
});