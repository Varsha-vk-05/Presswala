// Application Data
const appData = {
    apartmentComplex: {
        name: "Prestige Lakeside Habitat",
        towers: ["A", "B", "C", "D"],
        floorsPerTower: 15,
        flatsPerFloor: 4,
        totalFlats: 3000,
        residents: 10000
    },
    services: {
        standard: { deliveryTime: "48 hours", commission: 12 },
        express: { deliveryTime: "24 hours", commission: 24 }
    },
    orderStages: [
        "Order Placed", "Pickup Scheduled", "Items Picked Up", 
        "Received at Vendor", "Ironing in Process", "Quality Check Complete", 
        "Out for Delivery", "Delivered", "Payment Complete"
    ],
    sampleOrders: [
        {
            id: "MP001",
            customer: "Rahul Sharma", 
            tower: "A", 
            floor: "12", 
            flat: "A1203",
            status: "Ironing in Process",
            items: 8,
            type: "Standard",
            pickupTime: "2025-09-12 10:00",
            deliveryTime: "2025-09-14 18:00",
            amount: 450,
            garments: [
                { type: "shirt", quantity: 3, price: 15 },
                { type: "trouser", quantity: 2, price: 20 },
                { type: "kurta", quantity: 3, price: 25 }
            ]
        },
        {
            id: "MP002",
            customer: "Priya Singh",
            tower: "B",
            floor: "8", 
            flat: "B0804",
            status: "Out for Delivery",
            items: 12,
            type: "Express",
            pickupTime: "2025-09-11 14:00",
            deliveryTime: "2025-09-12 20:00",
            amount: 680,
            garments: [
                { type: "saree", quantity: 2, price: 50 },
                { type: "shirt", quantity: 4, price: 15 },
                { type: "jeans", quantity: 6, price: 25 }
            ]
        },
        {
            id: "MP003",
            customer: "Amit Kumar",
            tower: "C",
            floor: "5",
            flat: "C0502",
            status: "Delivered",
            items: 6,
            type: "Standard",
            pickupTime: "2025-09-10 09:00",
            deliveryTime: "2025-09-12 15:00",
            amount: 320,
            garments: [
                { type: "shirt", quantity: 4, price: 15 },
                { type: "trouser", quantity: 2, price: 20 }
            ]
        },
        {
            id: "MP004",
            customer: "Neha Gupta",
            tower: "D",
            floor: "10",
            flat: "D1003",
            status: "Pickup Scheduled",
            items: 5,
            type: "Express",
            pickupTime: "2025-09-12 11:00",
            deliveryTime: "2025-09-13 14:00",
            amount: 280,
            garments: [
                { type: "shirt", quantity: 2, price: 15 },
                { type: "kurta", quantity: 3, price: 25 }
            ]
        },
        {
            id: "MP005", 
            customer: "Rajesh Patel",
            tower: "B",
            floor: "3",
            flat: "B0301",
            status: "Quality Check Complete", 
            items: 10,
            type: "Standard",
            pickupTime: "2025-09-11 16:00",
            deliveryTime: "2025-09-13 18:00",
            amount: 450,
            garments: [
                { type: "trouser", quantity: 4, price: 20 },
                { type: "jeans", quantity: 6, price: 25 }
            ]
        }
    ],
    vendors: [
        {
            id: "V001",
            name: "Perfect Iron Services",
            rating: 4.8,
            ordersCompleted: 245,
            earningsThisMonth: 45600
        },
        {
            id: "V002", 
            name: "Express Pressing",
            rating: 4.6,
            ordersCompleted: 189,
            earningsThisMonth: 38200
        }
    ],
    pricing: {
        shirt: 15,
        trouser: 20,
        saree: 50,
        kurta: 25,
        jeans: 25
    },
    company: {
        name: "Yugayatra OPC Private Limited",
        website: "mypresswala.in"
    }
};

// Global variables
let currentSection = 'home';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing MyPressWala application...');
    initializeApp();
});

function initializeApp() {
    try {
        initNavigation();
        initBookingForm();
        initOrderTracking();
        initVendorPanel();
        initAdminPanel();
        initModals();
        console.log('MyPressWala application initialized successfully');
    } catch (error) {
        console.error('Error initializing application:', error);
    }
}

// Navigation functionality with robust section switching
function initNavigation() {
    console.log('Initializing navigation...');
    
    // Mobile menu toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Mobile menu toggle clicked');
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = link.getAttribute('data-section');
            console.log('Nav link clicked:', targetSection);
            
            if (targetSection) {
                switchToSection(targetSection);
                updateActiveNavLink(targetSection);
                
                // Close mobile menu
                if (navMenu && navToggle) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
            }
        });
    });

    // CTA buttons on homepage
    const ctaButtons = document.querySelectorAll('.btn-book, .btn-track');
    ctaButtons.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = btn.getAttribute('data-section');
            console.log('CTA button clicked:', targetSection);
            
            if (targetSection) {
                switchToSection(targetSection);
                updateActiveNavLink(targetSection);
            }
        });
    });

    console.log('Navigation initialized with', navLinks.length, 'nav links');
}

function switchToSection(sectionId) {
    console.log('Switching to section:', sectionId);
    
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(function(section) {
        section.style.display = 'none';
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
        targetSection.classList.add('active');
        currentSection = sectionId;
        
        console.log('Successfully switched to section:', sectionId);
        
        // Initialize section-specific functionality with a small delay
        setTimeout(function() {
            initializeSectionContent(sectionId);
        }, 100);
    } else {
        console.error('Section not found:', sectionId);
    }
}

function initializeSectionContent(sectionId) {
    console.log('Initializing content for section:', sectionId);
    
    switch(sectionId) {
        case 'tracking':
            populateOrdersList();
            break;
        case 'vendor':
            populateVendorOrders();
            break;
        case 'admin':
            populateAdminVendors();
            break;
        case 'booking':
            // Booking form is already initialized
            updatePriceSummary();
            break;
    }
}

function updateActiveNavLink(sectionId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function(link) {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector('.nav-link[data-section="' + sectionId + '"]');
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Booking Form functionality
function initBookingForm() {
    console.log('Initializing booking form...');
    
    const bookingForm = document.getElementById('booking-form');
    const towerSelect = document.getElementById('tower');
    const floorSelect = document.getElementById('floor');
    const garmentItems = document.getElementById('garment-items');
    const addGarmentBtn = document.getElementById('add-garment');
    
    if (!bookingForm) {
        console.log('Booking form not found, skipping initialization');
        return;
    }

    // Tower and floor selection
    if (towerSelect && floorSelect) {
        towerSelect.addEventListener('change', function() {
            const selectedTower = towerSelect.value;
            console.log('Tower selected:', selectedTower);
            
            floorSelect.innerHTML = '<option value="">Select Floor</option>';
            
            if (selectedTower) {
                for (let i = 1; i <= appData.apartmentComplex.floorsPerTower; i++) {
                    const option = document.createElement('option');
                    option.value = i;
                    option.textContent = 'Floor ' + i;
                    floorSelect.appendChild(option);
                }
                console.log('Added', appData.apartmentComplex.floorsPerTower, 'floor options');
            }
        });
    }

    // Add garment functionality
    if (addGarmentBtn && garmentItems) {
        addGarmentBtn.addEventListener('click', function() {
            console.log('Adding new garment item');
            const newItem = createGarmentItem();
            garmentItems.appendChild(newItem);
            updatePriceSummary();
            toggleRemoveButtons();
        });

        // Price calculation listeners
        garmentItems.addEventListener('change', function() {
            console.log('Garment items changed, updating price');
            updatePriceSummary();
        });
        garmentItems.addEventListener('input', updatePriceSummary);
    }

    // Service type listeners
    const serviceRadios = document.querySelectorAll('input[name="service"]');
    serviceRadios.forEach(function(radio) {
        radio.addEventListener('change', function() {
            console.log('Service type changed to:', radio.value);
            updatePriceSummary();
        });
    });

    // Set pickup date
    const pickupDateInput = document.getElementById('pickup-date');
    if (pickupDateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowStr = tomorrow.toISOString().split('T')[0];
        pickupDateInput.min = tomorrowStr;
        pickupDateInput.value = tomorrowStr;
    }

    // Form submission
    bookingForm.addEventListener('submit', handleBookingSubmission);

    // Initial setup
    updatePriceSummary();
    toggleRemoveButtons();
    
    console.log('Booking form initialized successfully');
}

function createGarmentItem() {
    const div = document.createElement('div');
    div.className = 'garment-item';
    
    div.innerHTML = `
        <select class="form-control garment-type">
            <option value="">Select Garment</option>
            <option value="shirt" data-price="15">Shirt (₹15)</option>
            <option value="trouser" data-price="20">Trouser (₹20)</option>
            <option value="saree" data-price="50">Saree (₹50)</option>
            <option value="kurta" data-price="25">Kurta (₹25)</option>
            <option value="jeans" data-price="25">Jeans (₹25)</option>
        </select>
        <input type="number" class="form-control garment-quantity" placeholder="Qty" min="1" value="1">
        <button type="button" class="btn-remove-garment">
            <i class="fas fa-times"></i>
        </button>
    `;

    // Add event listeners
    const typeSelect = div.querySelector('.garment-type');
    const quantityInput = div.querySelector('.garment-quantity');
    const removeBtn = div.querySelector('.btn-remove-garment');

    typeSelect.addEventListener('change', updatePriceSummary);
    quantityInput.addEventListener('input', updatePriceSummary);
    
    removeBtn.addEventListener('click', function() {
        console.log('Removing garment item');
        div.remove();
        updatePriceSummary();
        toggleRemoveButtons();
    });

    return div;
}

function toggleRemoveButtons() {
    const items = document.querySelectorAll('.garment-item');
    items.forEach(function(item) {
        const removeBtn = item.querySelector('.btn-remove-garment');
        if (removeBtn) {
            removeBtn.style.display = items.length > 1 ? 'flex' : 'none';
        }
    });
}

function updatePriceSummary() {
    const garmentItems = document.querySelectorAll('.garment-item');
    const serviceRadio = document.querySelector('input[name="service"]:checked');
    
    if (!serviceRadio) {
        console.log('No service type selected');
        return;
    }
    
    const serviceType = serviceRadio.value;
    const commission = appData.services[serviceType].commission;
    
    let subtotal = 0;
    
    garmentItems.forEach(function(item) {
        const typeSelect = item.querySelector('.garment-type');
        const quantityInput = item.querySelector('.garment-quantity');
        
        if (typeSelect && quantityInput && typeSelect.value && quantityInput.value) {
            const priceData = typeSelect.selectedOptions[0].getAttribute('data-price');
            const price = parseInt(priceData) || 0;
            const quantity = parseInt(quantityInput.value) || 0;
            subtotal += price * quantity;
        }
    });

    const platformFee = Math.round(subtotal * (commission / 100));
    const total = subtotal + platformFee;

    const subtotalEl = document.getElementById('subtotal');
    const platformFeeEl = document.getElementById('platform-fee');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = '₹' + subtotal;
    if (platformFeeEl) platformFeeEl.textContent = '₹' + platformFee;
    if (totalEl) totalEl.textContent = '₹' + total;
    
    console.log('Price updated - Subtotal:', subtotal, 'Platform Fee:', platformFee, 'Total:', total);
}

function handleBookingSubmission(e) {
    e.preventDefault();
    console.log('Booking form submitted');
    
    showLoading();
    
    setTimeout(function() {
        hideLoading();
        
        const orderId = 'MP' + String(Math.floor(Math.random() * 9000) + 1000);
        console.log('Generated order ID:', orderId);
        
        const newOrder = {
            id: orderId,
            customer: "Current User",
            tower: document.getElementById('tower').value,
            floor: document.getElementById('floor').value,
            flat: document.getElementById('flat').value,
            status: "Order Placed",
            type: document.querySelector('input[name="service"]:checked').value === 'express' ? 'Express' : 'Standard',
            pickupTime: document.getElementById('pickup-date').value + ' ' + (document.getElementById('pickup-time').value || '09:00'),
            amount: parseInt(document.getElementById('total').textContent.replace('₹', '')) || 0,
            items: document.querySelectorAll('.garment-item').length,
            garments: []
        };

        appData.sampleOrders.unshift(newOrder);
        
        document.getElementById('generated-order-id').textContent = orderId;
        showModal('success-modal');
        
        // Reset form
        resetBookingForm();
        
    }, 2000);
}

function resetBookingForm() {
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.reset();
        
        // Reset garment items
        const garmentContainer = document.getElementById('garment-items');
        if (garmentContainer) {
            garmentContainer.innerHTML = '';
            garmentContainer.appendChild(createGarmentItem());
            toggleRemoveButtons();
            updatePriceSummary();
        }
    }
}

// Order Tracking functionality
function initOrderTracking() {
    console.log('Initializing order tracking...');
    
    const searchBtn = document.getElementById('search-order');
    const searchInput = document.getElementById('order-search');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            const orderId = searchInput.value.trim().toUpperCase();
            console.log('Searching for order:', orderId);
            if (orderId) {
                searchOrder(orderId);
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const orderId = searchInput.value.trim().toUpperCase();
                console.log('Enter pressed, searching for order:', orderId);
                if (orderId) {
                    searchOrder(orderId);
                }
            }
        });
        
        console.log('Order tracking search initialized');
    }
}

function populateOrdersList() {
    console.log('Populating orders list...');
    
    const ordersList = document.getElementById('orders-list');
    if (!ordersList) {
        console.log('Orders list element not found');
        return;
    }
    
    ordersList.innerHTML = '';
    
    appData.sampleOrders.forEach(function(order) {
        const orderCard = createOrderCard(order);
        ordersList.appendChild(orderCard);
    });
    
    console.log('Added', appData.sampleOrders.length, 'orders to the list');
}

function createOrderCard(order) {
    const div = document.createElement('div');
    div.className = 'order-card';
    div.setAttribute('data-order-id', order.id);
    
    const statusStage = appData.orderStages.indexOf(order.status);
    const progressPercentage = ((statusStage + 1) / appData.orderStages.length) * 100;
    
    div.innerHTML = `
        <div class="order-header">
            <div class="order-id">${order.id}</div>
            <div class="status status--${getStatusClass(order.status)}">${order.status}</div>
        </div>
        <div class="order-info">
            <div><strong>Customer:</strong> ${order.customer}</div>
            <div><strong>Location:</strong> ${order.tower}${order.floor}${order.flat}</div>
            <div><strong>Items:</strong> ${order.items || order.garments?.length || 0}</div>
            <div><strong>Type:</strong> ${order.type}</div>
            <div><strong>Amount:</strong> ₹${order.amount}</div>
        </div>
        <div class="progress-bar">
            <div class="progress-fill" style="width: ${progressPercentage}%"></div>
        </div>
    `;
    
    div.addEventListener('click', function() {
        console.log('Order card clicked:', order.id);
        showOrderDetails(order);
    });
    
    return div;
}

function getStatusClass(status) {
    if (status === 'Delivered' || status === 'Payment Complete') return 'success';
    if (status === 'Order Placed' || status === 'Pickup Scheduled') return 'info';
    if (status === 'Out for Delivery') return 'warning';
    return 'info';
}

function searchOrder(orderId) {
    const order = appData.sampleOrders.find(function(o) { 
        return o.id === orderId; 
    });
    
    if (order) {
        console.log('Order found:', order);
        showOrderDetails(order);
    } else {
        console.log('Order not found:', orderId);
        alert('Order not found. Please check the Order ID.');
    }
}

function showOrderDetails(order) {
    console.log('Showing order details for:', order.id);
    
    const orderDetails = document.getElementById('order-details');
    const ordersList = document.getElementById('orders-list');
    
    if (!orderDetails || !ordersList) {
        console.error('Order details or orders list element not found');
        return;
    }
    
    const statusStage = appData.orderStages.indexOf(order.status);
    
    orderDetails.innerHTML = `
        <div class="order-detail-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
            <h3>Order Details - ${order.id}</h3>
            <button class="btn btn--outline" onclick="hideOrderDetails()">Back to List</button>
        </div>
        <div class="order-detail-content">
            <div class="order-info-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px; margin-bottom: 32px;">
                <div class="info-item">
                    <label style="font-weight: 600; color: var(--color-text-secondary);">Customer:</label>
                    <span style="display: block; margin-top: 4px;">${order.customer}</span>
                </div>
                <div class="info-item">
                    <label style="font-weight: 600; color: var(--color-text-secondary);">Location:</label>
                    <span style="display: block; margin-top: 4px;">Tower ${order.tower}, Floor ${order.floor}, Flat ${order.flat}</span>
                </div>
                <div class="info-item">
                    <label style="font-weight: 600; color: var(--color-text-secondary);">Service Type:</label>
                    <span style="display: block; margin-top: 4px;">${order.type}</span>
                </div>
                <div class="info-item">
                    <label style="font-weight: 600; color: var(--color-text-secondary);">Pickup Time:</label>
                    <span style="display: block; margin-top: 4px;">${formatDateTime(order.pickupTime)}</span>
                </div>
                <div class="info-item">
                    <label style="font-weight: 600; color: var(--color-text-secondary);">Expected Delivery:</label>
                    <span style="display: block; margin-top: 4px;">${formatDateTime(order.deliveryTime)}</span>
                </div>
                <div class="info-item">
                    <label style="font-weight: 600; color: var(--color-text-secondary);">Total Amount:</label>
                    <span style="display: block; margin-top: 4px; color: var(--color-primary); font-weight: 600;">₹${order.amount}</span>
                </div>
            </div>
            
            <div class="order-stages">
                ${appData.orderStages.map(function(stage, index) {
                    return `
                        <div class="stage ${index <= statusStage ? 'completed' : ''} ${index === statusStage ? 'current' : ''}">
                            <div class="stage-icon">
                                <i class="fas fa-${getStageIcon(stage)}"></i>
                            </div>
                            <div class="stage-label">${stage}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
    
    ordersList.style.display = 'none';
    orderDetails.style.display = 'block';
}

window.hideOrderDetails = function() {
    console.log('Hiding order details');
    const orderDetails = document.getElementById('order-details');
    const ordersList = document.getElementById('orders-list');
    
    if (orderDetails) orderDetails.style.display = 'none';
    if (ordersList) ordersList.style.display = 'block';
};

function getStageIcon(stage) {
    const icons = {
        'Order Placed': 'clipboard-check',
        'Pickup Scheduled': 'calendar-alt',
        'Items Picked Up': 'truck',
        'Received at Vendor': 'warehouse',
        'Ironing in Process': 'tshirt',
        'Quality Check Complete': 'check-circle',
        'Out for Delivery': 'shipping-fast',
        'Delivered': 'home',
        'Payment Complete': 'credit-card'
    };
    return icons[stage] || 'circle';
}

function formatDateTime(dateTimeString) {
    if (!dateTimeString) return 'Not set';
    const date = new Date(dateTimeString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}

// Vendor Panel functionality
function initVendorPanel() {
    console.log('Initializing vendor panel...');
    
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            console.log('Filter clicked:', btn.dataset.filter);
            filterBtns.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');
            filterVendorOrders(btn.dataset.filter);
        });
    });
    
    console.log('Vendor panel initialized with', filterBtns.length, 'filter buttons');
}

function populateVendorOrders() {
    console.log('Populating vendor orders...');
    
    const vendorOrdersList = document.getElementById('vendor-orders-list');
    if (!vendorOrdersList) {
        console.log('Vendor orders list element not found');
        return;
    }
    
    vendorOrdersList.innerHTML = '';
    
    appData.sampleOrders.forEach(function(order) {
        const vendorOrder = createVendorOrderCard(order);
        vendorOrdersList.appendChild(vendorOrder);
    });
    
    console.log('Added', appData.sampleOrders.length, 'orders to vendor panel');
}

function createVendorOrderCard(order) {
    const div = document.createElement('div');
    div.className = 'vendor-order-card';
    div.setAttribute('data-filter', getOrderFilter(order.status));
    div.style.cssText = `
        background: var(--color-surface);
        border-radius: var(--radius-lg);
        padding: var(--space-16);
        margin-bottom: var(--space-12);
        box-shadow: var(--shadow-sm);
        transition: all var(--duration-normal) var(--ease-standard);
    `;
    
    div.innerHTML = `
        <div class="vendor-order-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <div class="order-id" style="font-weight: 600; color: var(--color-primary);">${order.id}</div>
            <div class="order-priority ${order.type.toLowerCase()}" style="padding: 4px 12px; border-radius: 20px; font-size: 12px; background: ${order.type === 'Express' ? 'var(--color-bg-4)' : 'var(--color-bg-3)'};">${order.type}</div>
        </div>
        <div class="vendor-order-info" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; margin-bottom: 16px; font-size: 14px;">
            <div><i class="fas fa-user"></i> ${order.customer}</div>
            <div><i class="fas fa-map-marker-alt"></i> ${order.tower}${order.floor}${order.flat}</div>
            <div><i class="fas fa-clock"></i> ${formatDateTime(order.pickupTime)}</div>
            <div><i class="fas fa-rupee-sign"></i> ₹${order.amount}</div>
        </div>
        <div class="vendor-order-actions" style="display: flex; gap: 8px; align-items: center;">
            <select class="form-control status-update" data-order-id="${order.id}" style="flex: 1;">
                ${appData.orderStages.map(function(stage) {
                    return `<option value="${stage}" ${stage === order.status ? 'selected' : ''}>${stage}</option>`;
                }).join('')}
            </select>
            <button class="btn btn--primary btn--sm update-status" data-order-id="${order.id}" style="white-space: nowrap;">Update</button>
        </div>
    `;
    
    // Add status update functionality
    const updateBtn = div.querySelector('.update-status');
    updateBtn.addEventListener('click', function() {
        const select = div.querySelector('.status-update');
        const newStatus = select.value;
        console.log('Updating order', order.id, 'to status:', newStatus);
        updateOrderStatus(order.id, newStatus);
    });
    
    return div;
}

function getOrderFilter(status) {
    if (['Order Placed', 'Pickup Scheduled'].includes(status)) return 'pickup';
    if (['Quality Check Complete', 'Out for Delivery'].includes(status)) return 'delivery';
    return 'all';
}

function filterVendorOrders(filter) {
    console.log('Filtering vendor orders by:', filter);
    const orders = document.querySelectorAll('.vendor-order-card');
    orders.forEach(function(order) {
        const orderFilter = order.getAttribute('data-filter');
        if (filter === 'all' || orderFilter === filter || orderFilter === 'all') {
            order.style.display = 'block';
        } else {
            order.style.display = 'none';
        }
    });
}

function updateOrderStatus(orderId, newStatus) {
    showLoading();
    
    setTimeout(function() {
        const order = appData.sampleOrders.find(function(o) {
            return o.id === orderId;
        });
        
        if (order) {
            order.status = newStatus;
            console.log('Updated order', orderId, 'status to:', newStatus);
        }
        
        hideLoading();
        
        // Refresh relevant displays
        if (currentSection === 'vendor') {
            populateVendorOrders();
        }
        if (currentSection === 'tracking') {
            populateOrdersList();
        }
        
        showToast('Order status updated successfully!');
    }, 1000);
}

// Admin Panel functionality
function initAdminPanel() {
    console.log('Admin panel ready for initialization');
}

function populateAdminVendors() {
    console.log('Populating admin vendors...');
    
    const vendorList = document.getElementById('admin-vendor-list');
    if (!vendorList) {
        console.log('Admin vendor list element not found');
        return;
    }
    
    vendorList.innerHTML = '';
    
    appData.vendors.forEach(function(vendor) {
        const vendorItem = document.createElement('div');
        vendorItem.className = 'vendor-item';
        
        vendorItem.innerHTML = `
            <div class="vendor-info">
                <div class="vendor-name" style="font-weight: 600; margin-bottom: 4px;">${vendor.name}</div>
                <div class="vendor-stats" style="font-size: 12px; color: var(--color-text-secondary);">
                    <span style="margin-right: 16px;"><i class="fas fa-star" style="color: gold;"></i> ${vendor.rating}</span>
                    <span><i class="fas fa-clipboard-check"></i> ${vendor.ordersCompleted} orders</span>
                </div>
            </div>
            <div class="vendor-earnings" style="font-weight: 600; color: var(--color-primary);">₹${vendor.earningsThisMonth.toLocaleString()}</div>
        `;
        
        vendorList.appendChild(vendorItem);
    });
    
    console.log('Added', appData.vendors.length, 'vendors to admin panel');
}

// Modal functionality
function initModals() {
    console.log('Initializing modals...');
    
    // Success modal track button
    const trackNewOrderBtn = document.getElementById('track-new-order');
    if (trackNewOrderBtn) {
        trackNewOrderBtn.addEventListener('click', function() {
            console.log('Track new order clicked');
            const successModal = document.getElementById('success-modal');
            if (successModal) {
                successModal.classList.add('hidden');
            }
            switchToSection('tracking');
            updateActiveNavLink('tracking');
        });
    }
    
    console.log('Modals initialized');
}

// Utility functions
function showLoading() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.classList.remove('hidden');
    }
}

function hideLoading() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.classList.add('hidden');
    }
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) {
        console.log('Modal not found:', modalId);
        return;
    }
    
    modal.classList.remove('hidden');
    console.log('Modal shown:', modalId);
    
    const closeButtons = modal.querySelectorAll('.modal-close');
    closeButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            modal.classList.add('hidden');
        });
    });
    
    const backdrop = modal.querySelector('.modal-backdrop');
    if (backdrop) {
        backdrop.addEventListener('click', function() {
            modal.classList.add('hidden');
        });
    }
}

function showToast(message) {
    console.log('Showing toast:', message);
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--color-success);
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 4000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(function() {
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(function() {
        toast.style.transform = 'translateX(100%)';
        setTimeout(function() {
            if (toast.parentNode) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 3000);
}