

$(document).ready(function() {
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Initialize home page carousel if it exists
    if ($('.carousel').length) {
        initializeCarousel();
    }
    
    // Initialize menu page if it exists
    if ($('.menu-page').length) {
        initializeMenuPage();
    }
    
    // Initialize booking form if it exists
    if ($('#bookingForm').length) {
        initializeBookingForm();
    }
    
    // Initialize cart functionality if on menu page
    if ($('.cart-icon').length) {
        $('.cart-icon').click(toggleCart);
        $('.close-cart').click(toggleCart);
        $('.continue-shopping').click(toggleCart);
        $('.checkout').click(showCheckoutForm);
        
        // Load cart from localStorage
        updateCartItems();
    }
    
});

// Cookie functions
function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = name + '=; Max-Age=-99999999; path=/';
}

document.addEventListener("DOMContentLoaded", function () {
    const cookiePopup = document.getElementById("cookie-consent");
    const acceptButton = document.getElementById("accept-cookies");
    const declineButton = document.getElementById("decline-cookies");

    if (!cookiePopup) {
        console.error("Cookie popup element not found! Check your HTML.");
        return;
    }

    // Show popup only if no choice has been made
    if (!localStorage.getItem("cookieConsent")) {
        cookiePopup.style.display = "flex"; // Make it visible
    }

    acceptButton.addEventListener("click", function () {
        localStorage.setItem("cookieConsent", "accepted");
        cookiePopup.style.display = "none";
    });

    declineButton.addEventListener("click", function () {
        localStorage.setItem("cookieConsent", "declined");
        cookiePopup.style.display = "none";
    });
});




// Save cart items to localStorage
function saveCartToLocalStorage(cartItems) {
    localStorage.setItem('laganBitesCart', JSON.stringify(cartItems));
}

// Load cart items from localStorage
function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('laganBitesCart');
    return savedCart ? JSON.parse(savedCart) : [];
}

// Mobile menu functionality
function initializeMobileMenu() {
    const $mobileMenuBtn = $('.mobile-menu-btn');
    if ($mobileMenuBtn.length) {
        $mobileMenuBtn.click(function() {
            const $navMenu = $('nav ul');
            $navMenu.toggleClass('active');
            $(this).text($navMenu.hasClass('active') ? '✕' : '☰');
        });
    }
}

// Home page carousel functionality
function initializeCarousel() {
    const $slides = $('.carousel-slide');
    const $dots = $('.carousel-dot');
    let currentSlide = 0;
    let slideInterval;
    
    // Initialize the first slide
    updateSlideDisplay();
    
    // Set up automatic slide changing
    startSlideInterval();
    
    // Add event listeners to dots
    $dots.each(function(index) {
        $(this).click(function() {
            currentSlide = index;
            updateSlideDisplay();
            resetSlideInterval();
        });
    });
    
    // Previous and next button functionality
    const $prevBtn = $('.carousel-prev');
    const $nextBtn = $('.carousel-next');
    
    if ($prevBtn.length) {
        $prevBtn.click(function() {
            changeSlide(-1);
            resetSlideInterval();
        });
    }
    
    if ($nextBtn.length) {
        $nextBtn.click(function() {
            changeSlide(1);
            resetSlideInterval();
        });
    }
    
    function startSlideInterval() {
        slideInterval = setInterval(function() {
            changeSlide(1);
        }, 5000); // Change slide every 5 seconds
    }
    
    function resetSlideInterval() {
        clearInterval(slideInterval);
        startSlideInterval();
    }
    
    function changeSlide(direction) {
        currentSlide = (currentSlide + direction + $slides.length) % $slides.length;
        updateSlideDisplay();
    }
    
    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        updateSlideDisplay();
    }
    
    function updateSlideDisplay() {
        $slides.hide();
        $slides.eq(currentSlide).show();
        
        $dots.removeClass('active');
        $dots.eq(currentSlide).addClass('active');
    }
}

// Menu page functionality
function initializeMenuPage() {
    // Load menu data
    fetchMenuItems();
    
    // Add event listeners to filters
    $('.menu-filters select, .menu-filters input[type="checkbox"]').change(applyFilters);
}

// Use static data for menu items
function fetchMenuItems() {
    // Static categories data
    const categories = [
        { id: 1, name: "Starters", displayOrder: 1 },
        { id: 2, name: "Main Courses", displayOrder: 2 },
        { id: 3, name: "Desserts", displayOrder: 3 },
        { id: 4, name: "Sides", displayOrder: 4 }
    ];
    
    // Update category filter with static data
    updateCategoryFilters(categories);
    
    // Static menu items data
    const menuItems = [
        {
            id: 1,
            name: "Seafood Chowder",
            description: "Creamy soup with fresh catch of the day, potatoes, and herbs",
            price: "8.95",
            image: "images/chowder.jpg",
            categoryId: 1,
            isVegetarian: false,
            isVegan: false,
            isGlutenFree: false,
            availableForTakeout: true
        },
        {
            id: 2,
            name: "Oysters",
            description: "Fresh local oysters served with mignonette sauce",
            price: "12.50",
            image: "images/oyster.webp",
            categoryId: 1,
            isVegetarian: false,
            isVegan: false,
            isGlutenFree: true,
            availableForTakeout: false
        },
        {
            id: 3,
            name: "Seafood Sharing Platter",
            description: "Mixed seafood selection with prawns, calamari, and fish bites",
            price: "16.95",
            image: "images/seafoodPlatter.jpg",
            categoryId: 1,
            isVegetarian: false,
            isVegan: false,
            isGlutenFree: false,
            availableForTakeout: true
        },
        {
            id: 4,
            name: "Grilled Salmon",
            description: "Fresh Atlantic salmon with herb butter, served with roasted vegetables",
            price: "18.95",
            image: "images/grilledSalmon.jpg",
            categoryId: 2,
            isVegetarian: false,
            isVegan: false,
            isGlutenFree: true,
            availableForTakeout: true
        },
        {
            id: 5,
            name: "Seafood Paella",
            description: "Traditional Spanish rice with mixed seafood, saffron, and vegetables",
            price: "22.50",
            image: "images/seafoodPaella.jpg",
            categoryId: 2,
            isVegetarian: false,
            isVegan: false,
            isGlutenFree: false,
            availableForTakeout: true
        },
        {
            id: 6,
            name: "Fish & Chips",
            description: "Locally caught white fish in crispy batter with hand-cut chips",
            price: "15.95",
            image: "images/fishChips.webp",
            categoryId: 2,
            isVegetarian: false,
            isVegan: false,
            isGlutenFree: false,
            availableForTakeout: true
        },
        {
            id: 7,
            name: "Sea Salt Caramel Cheesecake",
            description: "Creamy cheesecake with sea salt caramel and chocolate crumb",
            price: "7.50",
            image: "images/SaltedCheesecake.webp",
            categoryId: 3,
            isVegetarian: true,
            isVegan: false,
            isGlutenFree: false,
            availableForTakeout: true
        },
        {
            id: 8,
            name: "Lemon Posset",
            description: "Traditional zesty dessert with fresh berries",
            price: "6.95",
            image: "images/lemonPosse.webp",
            categoryId: 3,
            isVegetarian: true,
            isVegan: false,
            isGlutenFree: true,
            availableForTakeout: true
        },
        {
            id: 9,
            name: "Hand-Cut Chips",
            description: "Thick-cut potatoes fried to perfection with sea salt",
            price: "4.50",
            image: "images/chips.jpeg",
            categoryId: 4,
            isVegetarian: true,
            isVegan: true,
            isGlutenFree: true,
            availableForTakeout: false
        },
        {
            id: 10,
            name: "Seasonal Vegetables",
            description: "Locally sourced vegetables, steamed and dressed with olive oil",
            price: "4.95",
            image: "images/vegetables.jpg",
            categoryId: 4,
            isVegetarian: true,
            isVegan: true,
            isGlutenFree: true,
            availableForTakeout: true
        },
        {
            id: 11, 
            name: "Soup Of The Day",
            description: "Ask your server for the soup of the day serverd with brown bread",
            price: "6.95",
            image: "images/soup.jpg", 
            categoryId: 1,
            isVegetarian: true, 
            isVegan: true, 
            isGlutenFree: false,
            availableForTakeout: false 
        },
        {
            id: 12, 
            name: "Salted Cod",
            description: "Cod roasted and covered in salt with a side of hand cut chips and vegetables",
            price: "17.95",
            image: "images/saltFish.jpg", 
            categoryId: 2,
            isVegetarian: false, 
            isVegan: false, 
            isGlutenFree: false,
            availableForTakeout: false 
        }
    ];
    
    // Display menu items grouped by category
    displayMenuItems(menuItems, categories);
}

// Update category filters dropdown
function updateCategoryFilters(categories) {
    const $categoryFilter = $('#category-filter');
    if (!$categoryFilter.length) return;
    
    categories.forEach(category => {
        const $option = $('<option>', {
            value: category.id,
            text: category.name
        });
        $categoryFilter.append($option);
    });
}

// Display menu items grouped by category
function displayMenuItems(menuItems, categories) {
    const $menuCategoriesContainer = $('.menu-categories');
    if (!$menuCategoriesContainer.length) return;
    
    // Clear existing content
    $menuCategoriesContainer.empty();
    
    // Group items by category
    const itemsByCategory = {};
    categories.forEach(cat => {
        itemsByCategory[cat.id] = [];
    });
    
    menuItems.forEach(item => {
        if (itemsByCategory[item.categoryId]) {
            itemsByCategory[item.categoryId].push(item);
        }
    });
    
    // Sort categories by display order
    categories.sort((a, b) => a.displayOrder - b.displayOrder);
    
    // Create HTML for each category and its items
    categories.forEach(category => {
        const items = itemsByCategory[category.id];
        if (!items || items.length === 0) return;
        
        const $categoryElement = $('<div>', {
            class: 'menu-category',
            'data-category-id': category.id
        });
        
        let categoryHTML = `<h2>${category.name}</h2><div class="menu-items">`;
        
        items.forEach(item => {
            categoryHTML += `
                <div class="menu-item" data-item-id="${item.id}" 
                     data-vegetarian="${item.isVegetarian}" 
                     data-vegan="${item.isVegan}" 
                     data-gluten-free="${item.isGlutenFree}"
                     data-takeout="${item.availableForTakeout}">
                    <img src="${item.image}" alt="${item.name}" class="menu-item-image">
                    <div class="item-details">
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                        <span class="price">£${parseFloat(item.price).toFixed(2)}</span>
                        <div class="dietary-indicators">
                            ${item.isVegetarian ? `<span class="dietary-badge vegetarian">Vegetarian</span>` : ''}
                            ${item.isVegan ? `<span class="dietary-badge vegan">Vegan</span>` : ''}
                            ${item.isGlutenFree ? `<span class="dietary-badge gluten-free">Gluten Free</span>` : ''}
                        </div>
                    </div>
                    ${item.availableForTakeout ? 
                        `<button class="add-to-cart" data-item='${JSON.stringify({
                            menuItemId: item.id,
                            name: item.name,
                            price: parseFloat(item.price),
                            quantity: 1
                        })}'>+</button>` : 
                        '<span class="dine-in-only">Dine-in only</span>'}
                </div>
            `;
        });
        
        categoryHTML += '</div>';
        $categoryElement.html(categoryHTML);
        $menuCategoriesContainer.append($categoryElement);
    });
    
    // Add event listeners for add to cart buttons
    $('.add-to-cart').click(function() {
        const itemData = JSON.parse($(this).attr('data-item'));
        addToCart(itemData);
    });
}

// Apply filters to menu items
function applyFilters() {
    const selectedCategory = $('#category-filter').val() || 'all';
    const vegetarianOnly = $('#vegetarian-filter').is(':checked');
    const veganOnly = $('#vegan-filter').is(':checked');
    const glutenFreeOnly = $('#gluten-free-filter').is(':checked');
    const takeoutOnly = $('#takeout-filter').is(':checked');
    
    // Show/hide categories based on category filter
    $('.menu-category').each(function() {
        const categoryId = $(this).data('category-id');
        if (selectedCategory === 'all' || selectedCategory == categoryId) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
    
    // Show/hide menu items based on dietary and takeout filters
    $('.menu-item').each(function() {
        if ($(this).closest('.menu-category').is(':hidden')) {
            return; // Skip items in hidden categories
        }
        
        const isVegetarian = $(this).data('vegetarian') === true;
        const isVegan = $(this).data('vegan') === true;
        const isGlutenFree = $(this).data('gluten-free') === true;
        const isTakeout = $(this).data('takeout') === true;
        
        let shouldShow = true;
        
        if (vegetarianOnly && !isVegetarian) shouldShow = false;
        if (veganOnly && !isVegan) shouldShow = false;
        if (glutenFreeOnly && !isGlutenFree) shouldShow = false;
        if (takeoutOnly && !isTakeout) shouldShow = false;
        
        $(this).toggle(shouldShow);
    });
    
    // Check if any items are visible in each visible category
    $('.menu-category:visible').each(function() {
        const hasVisibleItems = $(this).find('.menu-item:visible').length > 0;
        $(this).toggle(hasVisibleItems);
    });
}

// Add to cart functionality
function addToCart(item) {
    // Get current cart
    let cartItems = loadCartFromLocalStorage();
    
    // Check if item already exists in cart
    const existingItemIndex = cartItems.findIndex(cartItem => cartItem.menuItemId === item.menuItemId);
    
    if (existingItemIndex >= 0) {
        // Item exists, increase quantity
        cartItems[existingItemIndex].quantity += 1;
    } else {
        // Item doesn't exist, add to cart
        cartItems.push(item);
    }
    
    // Save updated cart to localStorage
    saveCartToLocalStorage(cartItems);
    
    // Update cart UI
    updateCartItems();
    
    // Show animation
    showAddToCartAnimation();
}

// Display cart items
function updateCartItems() {
    const cartItems = loadCartFromLocalStorage();
    const $cartItemsContainer = $('.cart-items');
    
    // Clear existing content
    $cartItemsContainer.empty();
    
    if (cartItems.length === 0) {
        $cartItemsContainer.html('<div class="empty-cart">Your cart is empty</div>');
        $('.cart-count').text('0');
        $('.total-amount').text('£0.00');
        return;
    }
    
    // Calculate total
    let total = 0;
    let itemCount = 0;
    
    // Create HTML for cart items
    cartItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemCount += item.quantity;
        
        const $cartItem = $(`
            <div class="cart-item" data-menu-item-id="${item.menuItemId}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">£${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase">+</button>
                </div>
                <div class="cart-item-total">£${itemTotal.toFixed(2)}</div>
                <button class="remove-item">×</button>
            </div>
        `);
        
        $cartItemsContainer.append($cartItem);
    });
    
    // Update cart count and total
    $('.cart-count').text(itemCount);
    $('.total-amount').text(`£${total.toFixed(2)}`);
    
    // Add event listeners for quantity buttons and remove button
    $('.quantity-btn.decrease').click(function() {
        const $cartItem = $(this).closest('.cart-item');
        const menuItemId = $cartItem.data('menu-item-id');
        const currentQuantity = parseInt($cartItem.find('.quantity').text());
        updateCartQuantity(menuItemId, currentQuantity - 1);
    });
    
    $('.quantity-btn.increase').click(function() {
        const $cartItem = $(this).closest('.cart-item');
        const menuItemId = $cartItem.data('menu-item-id');
        const currentQuantity = parseInt($cartItem.find('.quantity').text());
        updateCartQuantity(menuItemId, currentQuantity + 1);
    });
    
    $('.remove-item').click(function() {
        const $cartItem = $(this).closest('.cart-item');
        const menuItemId = $cartItem.data('menu-item-id');
        removeFromCart(menuItemId);
    });
}

// Update cart item quantity
function updateCartQuantity(menuItemId, newQuantity) {
    let cartItems = loadCartFromLocalStorage();
    
    const itemIndex = cartItems.findIndex(item => item.menuItemId == menuItemId);
    if (itemIndex >= 0) {
        if (newQuantity <= 0) {
            // Remove item if quantity is 0 or less
            cartItems.splice(itemIndex, 1);
        } else {
            // Update quantity
            cartItems[itemIndex].quantity = newQuantity;
        }
        
        saveCartToLocalStorage(cartItems);
        updateCartItems();
    }
}

// Remove item from cart
function removeFromCart(menuItemId) {
    let cartItems = loadCartFromLocalStorage();
    cartItems = cartItems.filter(item => item.menuItemId != menuItemId);
    saveCartToLocalStorage(cartItems);
    updateCartItems();
}

// Show add to cart animation
function showAddToCartAnimation() {
    $('.cart-icon').addClass('added');
    setTimeout(() => {
        $('.cart-icon').removeClass('added');
    }, 300);
}

// Toggle cart modal
function toggleCart() {
    $('.cart-modal').toggleClass('active');
    // Reset checkout form view when closing cart
    if (!$('.cart-modal').hasClass('active')) {
        resetCartView();
    }
}

// Reset cart view (hide checkout form and confirmation)
function resetCartView() {
    $('.checkout-form').hide();
    $('.order-confirmation').hide();
    $('.cart-items, .cart-total, .cart-buttons').show();
}

// Show checkout form
function showCheckoutForm() {
    $('.cart-items, .cart-total, .cart-buttons').hide();
    $('.checkout-form').show();
    
    // Set up checkout options
    $('.checkout-option').click(function() {
        $('.checkout-option').removeClass('active');
        $(this).addClass('active');
        
        const isDelivery = $(this).attr('id') === 'delivery-option';
        $('#is-delivery').val(isDelivery);
        $('#delivery-address-container').toggle(isDelivery);
    });
    
    // Handle form submission
    $('.checkout-form form').submit(function(e) {
        e.preventDefault();
        processOrder();
    });
}

// Process order
function processOrder() {
    // Here you'd typically send the order to a server
    // For now, we'll just show a confirmation and clear the cart
    
    // Generate a random order ID
    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    $('#confirmation-order-id').text(orderId);
    $('#confirmation-total').text($('.total-amount').text());
    
    // Show confirmation
    $('.checkout-form').hide();
    $('.order-confirmation').show();
    
    // Clear the cart
    localStorage.removeItem('laganBitesCart');
    
    // Add event listener for "Back to Menu" button
    $('#back-to-menu').click(function() {
        toggleCart();
        resetCartView();
        updateCartItems();
    });
}

// Booking form functionality
function initializeBookingForm() {
    $('#bookingForm').submit(function(e) {
        e.preventDefault();
        
        // Get form data
        const name = $('#name').val();
        const email = $('#email').val();
        const phone = $('#phone').val();
        const guests = $('#guests').val();
        const date = $('#date').val();
        const hour = $('#hour').val();
        const minute = $('#minute').val();
        const ampm = $('#ampm').val();
        const specialRequests = $('#special-requests').val();
        
        // Here you would typically send the data to a server
        // For demo purposes, we'll just show a confirmation
        
        // Create a booking confirmation message
        const bookingTime = `${hour}:${minute} ${ampm}`;
        const $confirmationMessage = $(`
            <div class="booking-confirmation">
                <h2>Thank You for Your Reservation!</h2>
                <p>Dear ${name},</p>
                <p>Your reservation has been confirmed for ${date} at ${bookingTime} for ${guests} guest(s).</p>
                <p>We'll send a confirmation to ${email} and may contact you at ${phone} if needed.</p>
                ${specialRequests ? `<p>Special requests: ${specialRequests}</p>` : ''}
                <p>We look forward to welcoming you to Lagan Bites!</p>
                <button class="cta-button" id="booking-done">Done</button>
            </div>
        `);
        
        // Replace form with confirmation
        $('#bookingForm').hide();
        $confirmationMessage.insertAfter('#bookingForm');
        
        // Add event listener for "Done" button
        $('#booking-done').click(function() {
            window.location.href = 'index.html';
        });
    });
}