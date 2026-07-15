// Mock Products Database
const PRODUCTS = [
    {
        id: 1,
        title: "Aether Alabaster Vase",
        price: 185.00,
        category: "Home",
        image: "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?q=80&width=600&auto=format&fit=crop",
        description: "Hand-carved solid alabaster vessel. Reflects soft ambient light with natural crystalline veining.",
        rating: 4.8
    },
    {
        id: 2,
        title: "Linear Desk Organizer",
        price: 95.00,
        category: "Office",
        image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&width=600&auto=format&fit=crop",
        description: "Anodized aluminum tray with modular partitions. A precise, architectural system for workspace tools.",
        rating: 4.6
    },
    {
        id: 3,
        title: "Solis Matte Table Lamp",
        price: 320.00,
        category: "Home",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&width=600&auto=format&fit=crop",
        description: "Serrated steel dome paired with a heavy travertine base. Emits a warm, glare-free downlight.",
        rating: 4.9
    },
    {
        id: 4,
        title: "Kyoto Oak Wireless Charger",
        price: 110.00,
        category: "Tech",
        image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?q=80&width=600&auto=format&fit=crop",
        description: "Sustainable Japanese white oak veneer encasing dual Qi fast-charging coils.",
        rating: 4.7
    },
    {
        id: 5,
        title: "Monolith Bookends (Pair)",
        price: 140.00,
        category: "Office",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&width=600&auto=format&fit=crop",
        description: "Brushed raw steel L-shapes backed by premium full-grain leather padding to protect surfaces.",
        rating: 4.5
    },
    {
        id: 6,
        title: "Apex Mechanical Keyboard",
        price: 260.00,
        category: "Tech",
        image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&width=600&auto=format&fit=crop",
        description: "CNC milled aluminum case, hot-swappable silent tactile switches, and blank PBT keycaps.",
        rating: 4.9
    },
    {
        id: 7,
        title: "Ebonized Ash Serving Tray",
        price: 130.00,
        category: "Home",
        image: "https://images.unsplash.com/photo-1531315630201-bb15abeb1653?q=80&width=600&auto=format&fit=crop",
        description: "Deep charcoal dyed ash wood tray. Softly curved handles with visible organic grain.",
        rating: 4.4
    },
    {
        id: 8,
        title: "Bespoke Leather Desk Mat",
        price: 155.00,
        category: "Office",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&width=600&auto=format&fit=crop",
        description: "Vegetable-tanned Tuscan leather. Smooth surface that patinas beautifully with daily usage.",
        rating: 4.8
    }
];

// App State
let state = {
    wishlists: {},
    activeWishlistId: null,
    selectedProductIdForWishlist: null
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    loadState();
    renderProducts();
    renderWishlists();
    setupEventListeners();
    updateGlobalWishlistBadge();
});

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem("aura-theme") || "light";
    const body = document.body;
    const themeBtn = document.getElementById("toggle-theme");
    const icon = themeBtn.querySelector("i");

    if (savedTheme === "dark") {
        body.classList.add("dark-mode");
        icon.className = "fa-regular fa-sun";
    } else {
        body.classList.remove("dark-mode");
        icon.className = "fa-regular fa-moon";
    }
}

function toggleTheme() {
    const body = document.body;
    const themeBtn = document.getElementById("toggle-theme");
    const icon = themeBtn.querySelector("i");
    
    if (body.classList.contains("dark-mode")) {
        body.classList.remove("dark-mode");
        icon.className = "fa-regular fa-moon";
        localStorage.setItem("aura-theme", "light");
        showToast("Switched to Light Mode");
    } else {
        body.classList.add("dark-mode");
        icon.className = "fa-regular fa-sun";
        localStorage.setItem("aura-theme", "dark");
        showToast("Switched to Dark Mode");
    }
}

// State Management (LocalStorage)
function loadState() {
    const savedWishlists = localStorage.getItem("aura-wishlists");
    
    if (savedWishlists) {
        try {
            state.wishlists = JSON.parse(savedWishlists);
        } catch (e) {
            console.error("Failed to parse wishlists", e);
            state.wishlists = getDemoWishlists();
        }
    } else {
        state.wishlists = getDemoWishlists();
    }
    
    // Set first wishlist as active drawer list by default
    const keys = Object.keys(state.wishlists);
    if (keys.length > 0) {
        state.activeWishlistId = keys[0];
    }
    
    saveState();
}

function saveState() {
    localStorage.setItem("aura-wishlists", JSON.stringify(state.wishlists));
    updateGlobalWishlistBadge();
}

function getDemoWishlists() {
    return {
        "list-demo-1": {
            id: "list-demo-1",
            name: "Office Workspace",
            items: [2, 5, 8],
            createdAt: Date.now() - 86400000 * 3
        },
        "list-demo-2": {
            id: "list-demo-2",
            name: "Living Room Accents",
            items: [1, 3, 7],
            createdAt: Date.now() - 86400000
        }
    };
}

// Render Products Gallery
function renderProducts(categoryFilter = "all") {
    const grid = document.getElementById("products-grid");
    grid.innerHTML = "";

    const filtered = categoryFilter === "all" 
        ? PRODUCTS 
        : PRODUCTS.filter(p => p.category === categoryFilter);

    filtered.forEach(product => {
        // Check if product is in ANY of the wishlists to highlight
        const isInAnyWishlist = Object.values(state.wishlists).some(w => w.items.includes(product.id));

        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
                <span class="product-tag">${product.category}</span>
                <button class="wishlist-btn ${isInAnyWishlist ? 'active' : ''}" data-id="${product.id}" aria-label="Add to Wishlist">
                    <i class="${isInAnyWishlist ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category} setup</div>
                <h3 class="product-title">${product.title}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <span class="product-rating">
                        <i class="fa-solid fa-star"></i> ${product.rating}
                    </span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    // Rebind wishlist buttons
    document.querySelectorAll(".wishlist-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.getAttribute("data-id"));
            openQuickAddModal(id);
        });
    });
}

// Render Wishlists Dashboard & Selectors
function renderWishlists() {
    const grid = document.getElementById("wishlists-grid");
    const selectA = document.getElementById("drawer-merge-source-a");
    const selectB = document.getElementById("drawer-merge-source-b");
    const drawerSelect = document.getElementById("drawer-active-list");
    
    // Clear previous
    if (grid) grid.innerHTML = "";
    
    // Keep selection values if they exist, to restore later
    const valA = selectA ? selectA.value : "";
    const valB = selectB ? selectB.value : "";
    const valDrawer = drawerSelect.value;
    
    // Clear drop downs, restore placeholder
    if (selectA) selectA.innerHTML = '<option value="" disabled selected>Choose a wishlist...</option>';
    if (selectB) selectB.innerHTML = '<option value="" disabled selected>Choose a wishlist...</option>';
    drawerSelect.innerHTML = '';
    
    const lists = Object.values(state.wishlists).sort((a, b) => b.createdAt - a.createdAt);
    
    if (lists.length === 0) {
        if (grid) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <i class="fa-regular fa-folder-open empty-state-icon"></i>
                    <p>No collections found. Create your first list above to start organizing.</p>
                </div>
            `;
        }
        return;
    }
    
    lists.forEach(list => {
        // Create dashboard card
        const card = document.createElement("div");
        card.className = "wishlist-card";
        
        let previewHtml = "";
        if (list.items.length === 0) {
            previewHtml = `<div class="preview-thumb-empty"><i class="fa-solid fa-plus"></i></div>`;
        } else {
            // Render first 4 item previews
            list.items.slice(0, 4).forEach(prodId => {
                const prod = PRODUCTS.find(p => p.id === prodId);
                if (prod) {
                    previewHtml += `<img src="${prod.image}" alt="${prod.title}" class="preview-thumb">`;
                }
            });
            if (list.items.length > 4) {
                previewHtml += `<div class="preview-thumb-empty">+${list.items.length - 4}</div>`;
            }
        }
        
        card.innerHTML = `
            <div class="wishlist-card-header">
                <div class="wishlist-name-group">
                    <h3 class="wishlist-card-name">${escapeHtml(list.name)}</h3>
                    <span class="wishlist-card-count">${list.items.length} ${list.items.length === 1 ? 'item' : 'items'}</span>
                </div>
                <div class="wishlist-card-actions">
                    <button class="icon-btn select-list-btn" data-id="${list.id}" title="View in Drawer">
                        <i class="fa-solid fa-chevron-right"></i>
                    </button>
                    <button class="icon-btn delete-list-btn" data-id="${list.id}" title="Delete Collection">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            </div>
            <div class="wishlist-card-items-preview">
                ${previewHtml}
            </div>
        `;
        if (grid) grid.appendChild(card);
        
        // Populate Merge Dropdowns
        if (selectA) {
            const optA = document.createElement("option");
            optA.value = list.id;
            optA.textContent = `${list.name} (${list.items.length} items)`;
            selectA.appendChild(optA);
        }
        
        if (selectB) {
            const optB = document.createElement("option");
            optB.value = list.id;
            optB.textContent = `${list.name} (${list.items.length} items)`;
            selectB.appendChild(optB);
        }
        
        // Populate Drawer Selector
        const optDrawer = document.createElement("option");
        optDrawer.value = list.id;
        optDrawer.textContent = list.name;
        drawerSelect.appendChild(optDrawer);
    });
    
    // Restore selections
    if (selectA && state.wishlists[valA]) selectA.value = valA;
    if (selectB && state.wishlists[valB]) selectB.value = valB;
    if (state.wishlists[valDrawer]) {
        drawerSelect.value = valDrawer;
        state.activeWishlistId = valDrawer;
    } else if (lists.length > 0) {
        drawerSelect.value = lists[0].id;
        state.activeWishlistId = lists[0].id;
    }
    
    const activeList = state.wishlists[state.activeWishlistId];
    const displayLabel = document.getElementById("active-list-label-display");
    if (displayLabel) {
        displayLabel.textContent = activeList ? activeList.name : "None";
    }
    
    // Bind Dashboard actions
    document.querySelectorAll(".delete-list-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const id = btn.getAttribute("data-id");
            deleteWishlist(id);
        });
    });
    
    document.querySelectorAll(".select-list-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            state.activeWishlistId = id;
            drawerSelect.value = id;
            renderDrawer();
            openDrawer();
        });
    });
    
    // Update live previews
    updateMergePreviews();
    renderDrawer();
}

// Render Drawer Contents
function renderDrawer() {
    const container = document.getElementById("drawer-items-container");
    const countBadge = document.getElementById("drawer-total-count");
    
    // Calculate total items combining all wishlists collection counts
    let totalCombinedCount = 0;
    Object.values(state.wishlists).forEach(list => {
        totalCombinedCount += list.items.length;
    });
    countBadge.textContent = totalCombinedCount;
    
    if (!state.activeWishlistId || !state.wishlists[state.activeWishlistId]) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-heart empty-state-icon"></i>
                <p>Select or create a wishlist collection to view items.</p>
            </div>
        `;
        return;
    }
    
    const activeList = state.wishlists[state.activeWishlistId];
    
    if (activeList.items.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-folder-open empty-state-icon"></i>
                <p>This collection is empty.<br>Browse the shop and add items.</p>
            </div>
        `;
        return;
    }
    
    let html = '<div class="drawer-items-list">';
    
    activeList.items.forEach(prodId => {
        const prod = PRODUCTS.find(p => p.id === prodId);
        if (prod) {
            html += `
                <div class="drawer-item" data-product-id="${prod.id}">
                    <img src="${prod.image}" alt="${prod.title}" class="drawer-item-img">
                    <div class="drawer-item-details">
                        <h4 class="drawer-item-title">${prod.title}</h4>
                        <span class="drawer-item-price">$${prod.price.toFixed(2)}</span>
                    </div>
                    <button class="drawer-item-remove" data-product-id="${prod.id}" aria-label="Remove item">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
        }
    });
    
    html += '</div>';
    container.innerHTML = html;
    
    // Bind remove buttons inside drawer
    container.querySelectorAll(".drawer-item-remove").forEach(btn => {
        btn.addEventListener("click", () => {
            const prodId = parseInt(btn.getAttribute("data-product-id"));
            removeFromWishlist(prodId, state.activeWishlistId);
        });
    });
}

// Update Global Nav Header Badge
function updateGlobalWishlistBadge() {
    const badge = document.getElementById("global-wishlist-count");
    
    // Sum total unique items across all wishlists
    const allItems = new Set();
    Object.values(state.wishlists).forEach(list => {
        list.items.forEach(id => allItems.add(id));
    });
    
    badge.textContent = allItems.size;
}

// Open Wishlist Selection Popover/Modal
function openQuickAddModal(productId) {
    state.selectedProductIdForWishlist = productId;
    const prod = PRODUCTS.find(p => p.id === productId);
    document.getElementById("modal-product-title").textContent = prod ? prod.title : "Product";
    
    const container = document.getElementById("modal-wishlist-options");
    container.innerHTML = "";
    
    const lists = Object.values(state.wishlists).sort((a, b) => b.createdAt - a.createdAt);
    
    lists.forEach(list => {
        const isAlreadyIn = list.items.includes(productId);
        const item = document.createElement("div");
        item.className = `wishlist-option-item ${isAlreadyIn ? 'selected' : ''}`;
        item.innerHTML = `
            <span>${escapeHtml(list.name)} (${list.items.length} items)</span>
            ${isAlreadyIn 
                ? '<i class="fa-solid fa-check"></i>' 
                : '<i class="fa-solid fa-plus"></i>'
            }
        `;
        
        item.addEventListener("click", () => {
            if (isAlreadyIn) {
                removeFromWishlist(productId, list.id);
                item.className = "wishlist-option-item";
                item.querySelector("i").className = "fa-solid fa-plus";
            } else {
                addToWishlist(productId, list.id);
                item.className = "wishlist-option-item selected";
                item.querySelector("i").className = "fa-solid fa-check";
            }
            // Update items count dynamically on option text
            const updatedList = state.wishlists[list.id];
            item.querySelector("span").textContent = `${updatedList.name} (${updatedList.items.length} items)`;
        });
        
        container.appendChild(item);
    });
    
    // Trigger CSS Active
    document.getElementById("quick-add-modal-overlay").classList.add("active");
    document.getElementById("quick-add-modal").classList.add("active");
}

function closeQuickAddModal() {
    document.getElementById("quick-add-modal-overlay").classList.remove("active");
    document.getElementById("quick-add-modal").classList.remove("active");
    document.getElementById("modal-new-list-name").value = "";
    state.selectedProductIdForWishlist = null;
    
    // Re-render gallery cards to ensure icon colors match updated state
    renderProducts(document.querySelector(".filter-tab.active").getAttribute("data-category"));
}

// Create Wishlist Collection
function createWishlist(name) {
    const trimmed = name.trim();
    if (!trimmed) {
        showToast("Collection name cannot be empty.", "error");
        return null;
    }
    
    // Check if name already exists
    const exists = Object.values(state.wishlists).some(w => w.name.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
        showToast("A collection with this name already exists.", "error");
        return null;
    }
    
    const id = "list-" + Date.now();
    state.wishlists[id] = {
        id: id,
        name: trimmed,
        items: [],
        createdAt: Date.now()
    };
    
    saveState();
    renderWishlists();
    showToast(`Created collection "${trimmed}"`);
    return id;
}

// Delete Wishlist Collection
function deleteWishlist(id) {
    const list = state.wishlists[id];
    if (!list) return;
    
    const name = list.name;
    delete state.wishlists[id];
    
    // If the active drawer list is deleted, switch active index
    if (state.activeWishlistId === id) {
        const keys = Object.keys(state.wishlists);
        state.activeWishlistId = keys.length > 0 ? keys[0] : null;
    }
    
    saveState();
    renderWishlists();
    showToast(`Deleted collection "${name}"`);
}

// Add Item to Wishlist
function addToWishlist(productId, wishlistId) {
    const list = state.wishlists[wishlistId];
    if (!list) return;
    
    if (!list.items.includes(productId)) {
        list.items.push(productId);
        saveState();
        renderWishlists();
        showToast(`Added to "${list.name}"`);
    }
}

// Remove Item from Wishlist
function removeFromWishlist(productId, wishlistId) {
    const list = state.wishlists[wishlistId];
    if (!list) return;
    
    const idx = list.items.indexOf(productId);
    if (idx !== -1) {
        list.items.splice(idx, 1);
        saveState();
        renderWishlists();
        showToast(`Removed from "${list.name}"`);
    }
}

// Merge Two Wishlists (Core Functionality)
function mergeWishlists(sourceIdA, sourceIdB, newName, deleteSources) {
    if (!sourceIdA || !sourceIdB) {
        showToast("Please select two distinct collections to merge.", "error");
        return;
    }
    if (sourceIdA === sourceIdB) {
        showToast("Source collections must be distinct.", "error");
        return;
    }
    
    const name = newName.trim();
    if (!name) {
        showToast("Please enter a name for the merged collection.", "error");
        return;
    }
    
    const listA = state.wishlists[sourceIdA];
    const listB = state.wishlists[sourceIdB];
    if (!listA || !listB) {
        showToast("Selected source collection does not exist.", "error");
        return;
    }
    
    // Combine items preserving ordering from A, then B, and removing duplicate IDs
    const combinedItems = [];
    const itemSet = new Set();
    
    // Add A items
    listA.items.forEach(id => {
        if (!itemSet.has(id)) {
            itemSet.add(id);
            combinedItems.push(id);
        }
    });
    
    // Add B items (only if not already added)
    listB.items.forEach(id => {
        if (!itemSet.has(id)) {
            itemSet.add(id);
            combinedItems.push(id);
        }
    });
    
    // Create new wishlist
    const newId = "list-" + Date.now();
    state.wishlists[newId] = {
        id: newId,
        name: name,
        items: combinedItems,
        createdAt: Date.now()
    };
    
    let deleteMessage = "";
    if (deleteSources) {
        delete state.wishlists[sourceIdA];
        delete state.wishlists[sourceIdB];
        deleteMessage = " & deleted source collections";
    }
    
    state.activeWishlistId = newId;
    saveState();
    renderWishlists();
    
    // Reset Merge Inputs
    document.getElementById("drawer-merged-list-name").value = "";
    document.getElementById("drawer-merge-source-a").value = "";
    document.getElementById("drawer-merge-source-b").value = "";
    
    showToast(`Merged into "${name}"${deleteMessage}`);
}

// Live Merge Visual Preview Logic
function updateMergePreviews() {
    const elA = document.getElementById("drawer-merge-source-a");
    const elB = document.getElementById("drawer-merge-source-b");
    const executeBtn = document.getElementById("drawer-execute-merge-btn");
    const nameInput = document.getElementById("drawer-merged-list-name");
    
    if (!elA || !elB || !executeBtn || !nameInput) return;
    
    const srcA = elA.value;
    const srcB = elB.value;
    
    if (srcA && srcB && srcA !== srcB && state.wishlists[srcA] && state.wishlists[srcB]) {
        executeBtn.disabled = false;
        
        // Suggest automatic name if new name is empty
        if (!nameInput.value.trim()) {
            const listA = state.wishlists[srcA];
            const listB = state.wishlists[srcB];
            nameInput.value = `${listA.name} & ${listB.name} Combined`;
        }
    } else {
        executeBtn.disabled = true;
    }
}

// UI Helpers (Drawer Control)
function openDrawer() {
    document.getElementById("wishlist-drawer-overlay").classList.add("active");
    document.getElementById("wishlist-drawer").classList.add("active");
    
    // Auto-expand active collection, collapse merge collection on drawer open
    const activeToggle = document.getElementById("drawer-active-toggle");
    const activeContent = document.getElementById("drawer-active-content");
    const mergeToggle = document.getElementById("drawer-merge-toggle");
    const mergeContent = document.getElementById("drawer-merge-content");
    
    if (activeToggle && activeContent) {
        activeToggle.classList.add("active");
        activeContent.classList.add("active");
    }
    if (mergeToggle && mergeContent) {
        mergeToggle.classList.remove("active");
        mergeContent.classList.remove("active");
    }
}

function closeDrawer() {
    document.getElementById("wishlist-drawer-overlay").classList.remove("active");
    document.getElementById("wishlist-drawer").classList.remove("active");
}

// Escape HTML Utility
function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Toast Notifications System
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    const icon = type === "success" 
        ? '<i class="fa-solid fa-circle-check"></i>' 
        : '<i class="fa-solid fa-circle-exclamation"></i>';
        
    toast.innerHTML = `
        ${icon}
        <span>${escapeHtml(message)}</span>
    `;
    
    container.appendChild(toast);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(-20px)";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Setup Event Listeners
function setupEventListeners() {
    // Theme Toggle
    document.getElementById("toggle-theme").addEventListener("click", toggleTheme);
    
    // Drawer Control
    document.getElementById("open-wishlist-drawer").addEventListener("click", openDrawer);
    document.getElementById("close-wishlist-drawer").addEventListener("click", closeDrawer);
    document.getElementById("wishlist-drawer-overlay").addEventListener("click", closeDrawer);
    
    // Quick Add Modal Control
    document.getElementById("close-quick-add-modal").addEventListener("click", closeQuickAddModal);
    document.getElementById("quick-add-modal-overlay").addEventListener("click", closeQuickAddModal);
    
    // Drawer active list change dropdown
    document.getElementById("drawer-active-list").addEventListener("change", (e) => {
        state.activeWishlistId = e.target.value;
        const activeList = state.wishlists[state.activeWishlistId];
        const displayLabel = document.getElementById("active-list-label-display");
        if (displayLabel) {
            displayLabel.textContent = activeList ? activeList.name : "None";
        }
        renderDrawer();
    });
    
    // Category filters
    document.querySelectorAll(".filter-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            const cat = tab.getAttribute("data-category");
            renderProducts(cat);
        });
    });
    
    // Create Wishlist button in drawer
    const drawerCreateBtn = document.getElementById("drawer-create-list-btn");
    if (drawerCreateBtn) {
        drawerCreateBtn.addEventListener("click", () => {
            const input = document.getElementById("drawer-new-list-name");
            const newId = createWishlist(input.value);
            if (newId) {
                state.activeWishlistId = newId;
                renderWishlists();
            }
            input.value = "";
        });
    }

    // Delete Active Wishlist button in drawer
    const drawerDeleteBtn = document.getElementById("drawer-delete-list-btn");
    if (drawerDeleteBtn) {
        drawerDeleteBtn.addEventListener("click", () => {
            if (state.activeWishlistId) {
                deleteWishlist(state.activeWishlistId);
            } else {
                showToast("No active collection selected to delete.", "error");
            }
        });
    }
    
    // Create & Add in quick add modal
    document.getElementById("modal-create-add-btn").addEventListener("click", () => {
        const input = document.getElementById("modal-new-list-name");
        const listId = createWishlist(input.value);
        if (listId && state.selectedProductIdForWishlist) {
            addToWishlist(state.selectedProductIdForWishlist, listId);
            closeQuickAddModal();
        }
    });
    
    // Merge Center source selections change
    document.getElementById("drawer-merge-source-a").addEventListener("change", updateMergePreviews);
    document.getElementById("drawer-merge-source-b").addEventListener("change", updateMergePreviews);
    
    // Execute Merge Button
    document.getElementById("drawer-execute-merge-btn").addEventListener("click", () => {
        const srcA = document.getElementById("drawer-merge-source-a").value;
        const srcB = document.getElementById("drawer-merge-source-b").value;
        const name = document.getElementById("drawer-merged-list-name").value;
        
        mergeWishlists(srcA, srcB, name, true); // Always delete source collections after merge
    });

    // Drawer Merge Collapsible Toggle & Active Collection Accordion
    const mergeToggle = document.getElementById("drawer-merge-toggle");
    const mergeContent = document.getElementById("drawer-merge-content");
    const activeToggle = document.getElementById("drawer-active-toggle");
    const activeContent = document.getElementById("drawer-active-content");
    
    if (mergeToggle && mergeContent && activeToggle && activeContent) {
        mergeToggle.addEventListener("click", () => {
            activeToggle.classList.remove("active");
            activeContent.classList.remove("active");
            mergeToggle.classList.toggle("active");
            mergeContent.classList.toggle("active");
        });
        
        activeToggle.addEventListener("click", () => {
            mergeToggle.classList.remove("active");
            mergeContent.classList.remove("active");
            activeToggle.classList.toggle("active");
            activeContent.classList.toggle("active");
        });
    }
}
