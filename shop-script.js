const products = [
    {
        id: 1,
        name: "Whey Protein Isolate",
        description: "High-quality whey protein isolate with 27g of protein per serving",
        price: 29.99,
        imageUrl: "WebsiteImages/Image28.jpg",
        category: "protein",
        stock: 100
    },
    {
        id: 2,
        name: "Creatine Monohydrate",
        description: "5g of pure creatine monohydrate per serving to enhance strength and performance",
        price: 19.99,
        imageUrl: "WebsiteImages/Image27.jpg",
        category: "performance",
        stock: 100
    },
    {
        id: 3,
        name: "Pre-Workout Complex",
        description: "Advanced formula with caffeine, beta-alanine, and citrulline malate for maximum energy",
        price: 34.99,
        imageUrl: "WebsiteImages/Image26.jpg",
        category: "energy",
        stock: 100
    },
    {
        id: 4,
        name: "BCAAs",
        description: "Branched-chain amino acids to support muscle recovery and growth",
        price: 24.99,
        imageUrl: "WebsiteImages/Image25.jpg",
        category: "recovery",
        stock: 100
    },
    {
        id: 5,
        name: "Vegan Protein Blend",
        description: "Plant-based protein blend with 24g of complete protein per serving",
        price: 32.99,
        imageUrl: "WebsiteImages/Image23.jpg",
        category: "protein",
        stock: 100
    },
    {
        id: 6,
        name: "Omega-3 Fish Oil",
        description: "High-potency omega-3 fatty acids to support heart and joint health",
        price: 18.99,
        imageUrl: "WebsiteImages/Image24.jpg",
        category: "health",
        stock: 100
    }
];

const fitnessClasses = [
    {
        id: 1,
        name: "Power HIIT Fusion",
        description: "High-intensity interval training designed to maximize calorie burn and improve cardio endurance.",
        category: "hiit",
        duration: 45,
        maxCapacity: 20
    },
    {
        id: 2,
        name: "Ultimate Strength Training",
        description: "Build muscle and improve overall body strength with our expert-guided strength training sessions.",
        category: "strength",
        duration: 60,
        maxCapacity: 15
    },
    {
        id: 3,
        name: "Mind & Body Yoga",
        description: "Find balance, improve flexibility and reduce stress with our holistic yoga sessions.",
        category: "yoga",
        duration: 55,
        maxCapacity: 25
    }
];

const classSchedules = [
    {
        id: 1,
        classId: 1,
        date: new Date("2025-04-10"),
        startTime: "09:00",
        bookings: 5
    },
    {
        id: 2,
        classId: 1,
        date: new Date("2025-04-11"),
        startTime: "18:00",
        bookings: 12
    },
    {
        id: 3,
        classId: 2,
        date: new Date("2025-04-10"),
        startTime: "11:00",
        bookings: 7
    },
    {
        id: 4,
        classId: 2,
        date: new Date("2025-04-12"),
        startTime: "10:00",
        bookings: 10
    },
    {
        id: 5,
        classId: 3,
        date: new Date("2025-04-11"),
        startTime: "08:00",
        bookings: 15
    },
    {
        id: 6,
        classId: 3,
        date: new Date("2025-04-12"),
        startTime: "16:00",
        bookings: 20
    }
];

let cart = [];

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    initShop();
    
    if (typeof initCookieConsent === 'function') {
        initCookieConsent();
    }
    
    if (typeof initFooterYear === 'function') {
        initFooterYear();
    }
    
    loadCart();
});

// Initialize shop
function initShop() {
    renderProducts(products);
    initProductFilters();
    initCart();
    initCheckout();
}

function renderProducts(productsToRender) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">No products found.</div>';
        return;
    }
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-category', product.category);
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.imageUrl}" alt="${product.name}">
            </div>
            <div class="product-content">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                 <span class="product-price">£${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" data-product-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                 </button>
             </div>
         </div>
        `;
        
        productsGrid.appendChild(productCard);
    });

    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            addToCart(productId);
        });
    });
}

function initProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            if (filter === 'all') {
                renderProducts(products);
            } else {
                const filteredProducts = products.filter(product => product.category === filter);
                renderProducts(filteredProducts);
            }
        });
    });
}

function initCart() {
    const cartToggle = document.getElementById('cart-toggle');
    const cartModal = document.getElementById('cart-modal');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    if (cartToggle && cartModal) {
        cartToggle.addEventListener('click', function() {
            openModal(cartModal);
            renderCart();
        });
    }
    
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });
    
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });
    
    const checkoutButton = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    
    if (checkoutButton && checkoutModal) {
        checkoutButton.addEventListener('click', function() {
            if (cart.length === 0) {
                showToast('Your cart is empty', 'error');
                return;
            }
            
            closeModal(cartModal);
            openModal(checkoutModal);
            renderOrderSummary();
        });
    }
    
    updateCartCount();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            productId: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl,
            quantity: 1
        });
    }
    
    saveCart();
    
    updateCartCount();
    
    showToast(`${product.name} added to cart`, 'success');
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalAmount = document.getElementById('cart-total-amount');
    
    if (!cartItemsContainer || !cartTotalAmount) return;
    
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
        cartTotalAmount.textContent = '£0.00';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        
        cartItemEl.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.imageUrl}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">£${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn decrement" data-product-id="${item.productId}">-</button>
                <span class="item-quantity">${item.quantity}</span>
                <button class="quantity-btn increment" data-product-id="${item.productId}">+</button>
            </div>
            <div class="cart-item-remove" data-product-id="${item.productId}">
                <i class="fas fa-trash"></i>
            </div>
        `;
        
        cartItemsContainer.appendChild(cartItemEl);
    });
    
    cartTotalAmount.textContent = `£${total.toFixed(2)}`;
    
    const decrementButtons = document.querySelectorAll('.quantity-btn.decrement');
    const incrementButtons = document.querySelectorAll('.quantity-btn.increment');
    const removeButtons = document.querySelectorAll('.cart-item-remove');
    
    decrementButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            updateCartItemQuantity(productId, -1);
        });
    });
    
    incrementButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            updateCartItemQuantity(productId, 1);
        });
    });
    
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            removeFromCart(productId);
        });
    });
}

function updateCartItemQuantity(productId, change) {
    const item = cart.find(item => item.productId === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartCount();
        renderCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.productId !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (!cartCount) return;
    
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (totalItems === 0) {
        cartCount.style.display = 'none';
    } else {
        cartCount.style.display = 'flex';
    }
}

function saveCart() {
    localStorage.setItem('fitlife-cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('fitlife-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

function initCheckout() {
    const checkoutForm = document.getElementById('checkout-form');
    const paymentMethodSelect = document.getElementById('payment-method');
    const creditCardFields = document.getElementById('credit-card-fields');
    const paypalFields = document.getElementById('paypal-fields');
    const confirmationModal = document.getElementById('confirmation-modal');
    const continueShopping = document.getElementById('continue-shopping-btn');
    
    if (paymentMethodSelect) {
        paymentMethodSelect.addEventListener('change', function() {
            const selectedMethod = this.value;
            
            if (selectedMethod === 'credit-card') {
                creditCardFields.classList.remove('hidden');
                paypalFields.classList.add('hidden');
            } else if (selectedMethod === 'paypal') {
                creditCardFields.classList.add('hidden');
                paypalFields.classList.remove('hidden');
            } else {
                creditCardFields.classList.add('hidden');
                paypalFields.classList.add('hidden');
            }
        });
    }
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const customerName = document.getElementById('customer-name').value;
            const customerEmail = document.getElementById('customer-email').value;
            
            processOrder(customerName, customerEmail);
        });
    }
    
    if (continueShopping) {
        continueShopping.addEventListener('click', function() {
            closeModal(confirmationModal);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

function renderOrderSummary() {
    const orderItems = document.getElementById('order-items');
    const orderTotalAmount = document.getElementById('order-total-amount');
    
    if (!orderItems || !orderTotalAmount) return;
    
    orderItems.innerHTML = '';
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const orderItemEl = document.createElement('div');
        orderItemEl.className = 'order-item';
        
        orderItemEl.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <span>£${itemTotal.toFixed(2)}</span>
        `;
        
        orderItems.appendChild(orderItemEl);
    });
    
    orderTotalAmount.textContent = `£${total.toFixed(2)}`;
}

function processOrder(customerName, customerEmail) {
    const checkoutModal = document.getElementById('checkout-modal');
    const confirmationModal = document.getElementById('confirmation-modal');
    const orderNumber = document.getElementById('order-number');
    const confirmationEmail = document.getElementById('confirmation-email');
    
    const randomOrderNum = Math.floor(100000 + Math.random() * 900000);
    
    if (orderNumber) orderNumber.textContent = `#${randomOrderNum}`;
    if (confirmationEmail) confirmationEmail.textContent = customerEmail;
    
    closeModal(checkoutModal);
    openModal(confirmationModal);
    
    cart = [];
    saveCart();
    updateCartCount();
}

function initClassBooking() {
    const bookClassButtons = document.querySelectorAll('.book-class-btn');
    
    bookClassButtons.forEach(button => {
        button.addEventListener('click', function() {
            const classCard = this.closest('.class-card');
            const classId = parseInt(classCard.getAttribute('data-class-id'));
            
            openBookingModal(classId);
        });
    });
}

function openBookingModal(classId) {
    const fitnessClass = fitnessClasses.find(c => c.id === classId);
    if (!fitnessClass) return;
    
    let bookingModal = document.getElementById('booking-modal');
    
    if (!bookingModal) {
        bookingModal = document.createElement('div');
        bookingModal.id = 'booking-modal';
        bookingModal.className = 'booking-modal modal';
        
        document.body.appendChild(bookingModal);
    }
    
    let categoryClass = '';
    if (fitnessClass.category === 'hiit') categoryClass = 'red';
    if (fitnessClass.category === 'strength') categoryClass = 'blue';
    if (fitnessClass.category === 'yoga') categoryClass = 'green';
    
    const availableSchedules = classSchedules.filter(schedule => schedule.classId === classId);
    
    const schedulesByDate = {};
    availableSchedules.forEach(schedule => {
        const dateStr = schedule.date.toISOString().split('T')[0];
        if (!schedulesByDate[dateStr]) {
            schedulesByDate[dateStr] = [];
        }
        schedulesByDate[dateStr].push(schedule);
    });
    
    let dateOptionsHtml = '';
    let firstDate = '';
    
    Object.keys(schedulesByDate).forEach((dateStr, index) => {
        const date = new Date(dateStr);
        const formattedDate = date.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        });
        
        const isSelected = index === 0;
        if (index === 0) firstDate = dateStr;
        
        dateOptionsHtml += `
            <div class="date-option ${isSelected ? 'selected' : ''}" data-date="${dateStr}">
                <div class="day">${date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                <div class="date">${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
            </div>
        `;
    });
    
    let timeOptionsHtml = '';
    
    if (firstDate && schedulesByDate[firstDate]) {
        schedulesByDate[firstDate].forEach(schedule => {
            const availableSpots = fitnessClass.maxCapacity - schedule.bookings;
            const isDisabled = availableSpots <= 0;
            
            timeOptionsHtml += `
                <div class="time-option ${isDisabled ? 'disabled' : ''}" data-schedule-id="${schedule.id}">
                    <div class="time">${schedule.startTime}</div>
                    <div class="availability">${availableSpots} spots left</div>
                </div>
            `;
        });
    }
    
    bookingModal.innerHTML = `
        <div class="booking-modal-content">
            <span class="close-modal">&times;</span>
            
            <div class="booking-class-details">
                <h2 class="booking-class-title">${fitnessClass.name}</h2>
                <span class="booking-class-tag ${categoryClass}">${fitnessClass.category}</span>
                <p class="booking-class-description">${fitnessClass.description}</p>
                <div class="booking-class-info">
                    <div class="booking-info-item">
                        <i class="fas fa-clock"></i>
                        <span>${fitnessClass.duration} minutes</span>
                    </div>
                    <div class="booking-info-item">
                        <i class="fas fa-users"></i>
                        <span>Max ${fitnessClass.maxCapacity} people</span>
                    </div>
                </div>
            </div>
            
            <div class="booking-form">
                <div class="booking-date-select">
                    <label>Select Date:</label>
                    <div class="date-grid">
                        ${dateOptionsHtml}
                    </div>
                </div>
                
                <div class="time-select">
                    <label>Select Time:</label>
                    <div class="time-grid" id="time-options">
                        ${timeOptionsHtml}
                    </div>
                </div>
                
                <div class="booking-details-form">
                    <div class="form-group">
                        <label for="booking-name">Full Name</label>
                        <input type="text" id="booking-name" name="booking-name" required>
                    </div>
                    <div class="form-group">
                        <label for="booking-email">Email Address</label>
                        <input type="email" id="booking-email" name="booking-email" required>
                    </div>
                    <button id="booking-submit-btn" class="booking-submit-btn" disabled>Book Class</button>
                </div>
            </div>
        </div>
    `;
    
    openModal(bookingModal);
    
    const closeButton = bookingModal.querySelector('.close-modal');
    const dateOptions = bookingModal.querySelectorAll('.date-option');
    const timeOptions = bookingModal.querySelectorAll('.time-option');
    const bookingSubmitBtn = document.getElementById('booking-submit-btn');
    
    closeButton.addEventListener('click', function() {
        closeModal(bookingModal);
    });
    
    dateOptions.forEach(option => {
        option.addEventListener('click', function() {
            const selectedDate = this.getAttribute('data-date');
            
            dateOptions.forEach(opt => opt.classList.remove('selected'));
            
            this.classList.add('selected');
            
            updateTimeOptions(selectedDate, fitnessClass.id, fitnessClass.maxCapacity);
        });
    });
    
    timeOptions.forEach(option => {
        if (!option.classList.contains('disabled')) {
            option.addEventListener('click', function() {
                timeOptions.forEach(opt => opt.classList.remove('selected'));
                
                this.classList.add('selected');
                
                bookingSubmitBtn.disabled = false;
            });
        }
    });
    
    bookingSubmitBtn.addEventListener('click', function() {
        const bookingName = document.getElementById('booking-name').value;
        const bookingEmail = document.getElementById('booking-email').value;
        const selectedTime = bookingModal.querySelector('.time-option.selected');
        
        if (!bookingName || !bookingEmail || !selectedTime) {
            showToast('Please fill in all required fields', 'error');
            return;
        }
        
        const scheduleId = parseInt(selectedTime.getAttribute('data-schedule-id'));
        
        processBooking(scheduleId, bookingName, bookingEmail, fitnessClass.name);
    });
}

function updateTimeOptions(dateStr, classId, maxCapacity) {
    const timeOptionsContainer = document.getElementById('time-options');
    if (!timeOptionsContainer) return;
    
    const schedules = classSchedules.filter(schedule => {
        return schedule.classId === classId && schedule.date.toISOString().split('T')[0] === dateStr;
    });
    
    let timeOptionsHtml = '';
    
    schedules.forEach(schedule => {
        const availableSpots = maxCapacity - schedule.bookings;
        const isDisabled = availableSpots <= 0;
        
        timeOptionsHtml += `
            <div class="time-option ${isDisabled ? 'disabled' : ''}" data-schedule-id="${schedule.id}">
                <div class="time">${schedule.startTime}</div>
                <div class="availability">${availableSpots} spots left</div>
            </div>
        `;
    });
    
    timeOptionsContainer.innerHTML = timeOptionsHtml;
    
    const timeOptions = timeOptionsContainer.querySelectorAll('.time-option');
    const bookingSubmitBtn = document.getElementById('booking-submit-btn');
    
    if (bookingSubmitBtn) bookingSubmitBtn.disabled = true;
    
    timeOptions.forEach(option => {
        if (!option.classList.contains('disabled')) {
            option.addEventListener('click', function() {
                timeOptions.forEach(opt => opt.classList.remove('selected'));
                
                this.classList.add('selected');
                
                if (bookingSubmitBtn) bookingSubmitBtn.disabled = false;
            });
        }
    });
}

function processBooking(scheduleId, customerName, customerEmail, className) {
    const schedule = classSchedules.find(s => s.id === scheduleId);
    if (!schedule) return;
    
    schedule.bookings += 1;
    
    const bookingModal = document.getElementById('booking-modal');
    closeModal(bookingModal);
    
    showToast(`You've booked a ${className} class!`, 'success');
}

function openModal(modal) {
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modal) {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function showToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}