// Initialize Icons on load
document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();
    navigate('home'); // Load Home by default
});

// Theme Toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;
let isDark = false;

themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    if (isDark) {
        htmlEl.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i data-lucide="sun"></i>';
    } else {
        htmlEl.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i data-lucide="moon"></i>';
    }
    lucide.createIcons();
});

// Simple Router
function navigate(page) {
    const mainContent = document.getElementById('main-content');
    
    // Update active nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if(link.textContent.toLowerCase() === page) {
            link.classList.add('active');
        }
    });

    if (page === 'home') {
        renderHome(mainContent);
    } else if (page === 'search') {
        renderSearch(mainContent);
    } else if (page === 'details') {
        renderDetails(mainContent);
    } else if (page === 'admin') {
        renderAdmin(mainContent);
    } else if (page === 'saved') {
        mainContent.innerHTML = `<div style="padding: 100px; text-align: center;"><h1>Saved Properties</h1><p>Your wishlist will appear here.</p></div>`;
    }
    
    // Re-initialize icons for newly injected HTML
    lucide.createIcons();
    window.scrollTo(0, 0);
}

function generatePropertyCard(title, location, price, image, type, highlight) {
    return `
        <div class="property-card glass-card">
            <div class="prop-image">
                <img src="${image}" alt="${title}">
                <div class="prop-badges">
                    <span class="badge">${type}</span>
                    <button class="btn-icon heart-btn"><i data-lucide="heart"></i></button>
                </div>
            </div>
            <div class="prop-content">
                <p class="prop-highlight"><i data-lucide="sparkles"></i> ${highlight}</p>
                <div class="prop-header">
                    <h3>${title}</h3>
                    <p class="prop-price">${price}</p>
                </div>
                <p class="prop-location"><i data-lucide="map-pin"></i> ${location}</p>
                <div class="prop-amenities">
                    <span><i data-lucide="wifi"></i> WiFi</span>
                    <span><i data-lucide="wind"></i> AC</span>
                    <span><i data-lucide="car"></i> Parking</span>
                </div>
                <div class="prop-actions">
                    <button class="btn-outline">Contact</button>
                    <button class="btn-primary" onclick="navigate('details')">View Details</button>
                </div>
            </div>
        </div>
    `;
}

function renderHome(container) {
    container.innerHTML = `
        <section class="hero">
            <div class="hero-content">
                <h1 class="hero-title">Find Your <span>Perfect</span> Home</h1>
                <p class="hero-subtitle">Flats, PGs, and shared rooms in Bengaluru</p>
                
                <div class="search-box glass">
                    <div class="search-input">
                        <i data-lucide="map-pin"></i>
                        <input type="text" placeholder="Search by location, locality...">
                    </div>
                    <div class="v-divider"></div>
                    <div class="search-input">
                        <i data-lucide="home"></i>
                        <select>
                            <option value="">Property Type</option>
                            <option value="pg">PG / Co-living</option>
                            <option value="flat">Flat / Apartment</option>
                            <option value="room">Shared Room</option>
                        </select>
                    </div>
                    <button class="btn-primary" onclick="navigate('search')">Search</button>
                </div>
            </div>
        </section>

        <section class="container">
            <div class="category-grid">
                <div class="category-card glass-card" onclick="navigate('search')">
                    <div class="cat-icon" style="background:#dbeafe; color:#3b82f6;"><i data-lucide="building"></i></div>
                    <h3>Flats</h3>
                </div>
                <div class="category-card glass-card" onclick="navigate('search')">
                    <div class="cat-icon" style="background:#ede9fe; color:#8b5cf6;"><i data-lucide="users"></i></div>
                    <h3>PGs Hub</h3>
                </div>
                <div class="category-card glass-card" onclick="navigate('search')">
                    <div class="cat-icon" style="background:#ccfbf1; color:#14b8a6;"><i data-lucide="key"></i></div>
                    <h3>Independent</h3>
                </div>
                <div class="category-card glass-card" onclick="navigate('search')">
                    <div class="cat-icon" style="background:#ffedd5; color:#f97316;"><i data-lucide="bed-double"></i></div>
                    <h3>Shared Rooms</h3>
                </div>
            </div>
        </section>

        <section class="container section-margin">
            <div class="section-header">
                <h2>Featured Listings</h2>
                <a href="#" class="view-all" onclick="navigate('search')">View All <i data-lucide="arrow-right"></i></a>
            </div>
            <div class="properties-grid">
                ${generatePropertyCard('Modern Flat in Indiranagar', 'Indiranagar, Bengaluru', '₹25,000 / mo', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=600', 'Flat', 'Fully Furnished')}
                ${generatePropertyCard('Cozy PG for Men', 'Koramangala, Bengaluru', '₹12,000 / mo', 'https://images.unsplash.com/photo-1502672260266-1c1de2d9d40a?auto=format&fit=crop&q=80&w=600', 'PG', 'Food Included')}
                ${generatePropertyCard('Luxury Apartment', 'HSR Layout, Bengaluru', '₹35,000 / mo', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600', 'Flat', 'Semi Furnished')}
            </div>
        </section>
    `;
}

function renderSearch(container) {
    container.innerHTML = `
        <div class="search-page">
            <div class="filters-bar glass">
                <div class="filter-group">
                    <label>Location</label>
                    <input type="text" value="Bengaluru, KA" class="filter-input">
                </div>
                <div class="filter-divider"></div>
                <div class="filter-group">
                    <label>Property Type</label>
                    <select class="filter-input">
                        <option>All Types</option>
                        <option>PG / Co-living</option>
                        <option>Flat</option>
                        <option>Independent House</option>
                    </select>
                </div>
                <div class="filter-divider"></div>
                <div class="filter-group">
                    <label>Budget Range</label>
                    <div style="display:flex; gap:10px; align-items:center;">
                        <input type="number" placeholder="Min ₹" class="filter-input" style="width:90px;">
                        <span style="color:var(--text-muted)">-</span>
                        <input type="number" placeholder="Max ₹" class="filter-input" style="width:90px;">
                    </div>
                </div>
                <button class="btn-primary" style="margin-left:auto; display:flex; align-items:center; gap:8px;"><i data-lucide="sliders-horizontal"></i> Filters</button>
            </div>

            <div class="search-content">
                <div class="search-results">
                    <p class="results-count">Over 1,000 properties found in Bengaluru</p>
                    <div class="properties-grid" style="grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px;">
                        ${generatePropertyCard('Modern Flat in Indiranagar', 'Indiranagar, Bengaluru', '₹25,000 / mo', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=600', 'Flat', 'Fully Furnished')}
                        ${generatePropertyCard('Cozy PG for Men', 'Koramangala, Bengaluru', '₹12,000 / mo', 'https://images.unsplash.com/photo-1502672260266-1c1de2d9d40a?auto=format&fit=crop&q=80&w=600', 'PG', 'Food Included')}
                        ${generatePropertyCard('Luxury Apartment', 'HSR Layout, Bengaluru', '₹35,000 / mo', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600', 'Flat', 'Semi Furnished')}
                        ${generatePropertyCard('Studio Apartment', 'Whitefield', '₹18,000 / mo', 'https://images.unsplash.com/photo-1588611910609-0268d80f81d1?auto=format&fit=crop&q=80&w=600', 'Flat', 'Fully Furnished')}
                        ${generatePropertyCard('Premium Shared Room', 'BTM Layout', '₹10,500 / mo', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=600', 'Shared', 'No Brokerage')}
                    </div>
                </div>
                <div class="search-map-container">
                    <div class="map-placeholder glass-card">
                        <i data-lucide="map" style="width: 64px; height: 64px; color: var(--accent-primary);"></i>
                        <h3>Interactive Map Area</h3>
                        <p>Pan and zoom to dynamically load nearby properties.</p>
                        <button class="btn-outline" style="margin-top: 16px;">Load Google Maps</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderDetails(container) {
    container.innerHTML = `
        <div class="details-page container section-margin">
            <!-- Header (Breadcrumb + Actions) -->
            <div class="details-header">
                <button class="btn-icon glass-card" onclick="navigate('search')"><i data-lucide="arrow-left"></i></button>
                <div class="details-actions">
                    <button class="btn-icon glass-card"><i data-lucide="share"></i></button>
                    <button class="btn-icon glass-card heart-btn"><i data-lucide="heart"></i></button>
                </div>
            </div>

            <!-- Gallery -->
            <div class="gallery-grid">
                <div class="gallery-main relative">
                    <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200" alt="Main View">
                    <div class="view-360-badge"><i data-lucide="box"></i> 360° View Inside</div>
                </div>
                <div class="gallery-side">
                    <img src="https://images.unsplash.com/photo-1502672260266-1c1de2d9d40a?auto=format&fit=crop&q=80&w=600" alt="Room">
                    <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600" alt="Living">
                </div>
            </div>

            <!-- Info Section -->
            <div class="details-info-grid">
                <div class="details-main-info">
                    <span class="badge" style="margin-bottom: 12px; display: inline-block;">Premium Flat</span>
                    <h1 class="details-title">Modern Flat in Indiranagar</h1>
                    <p class="details-location"><i data-lucide="map-pin"></i> Indiranagar, Bengaluru, KA - 560038</p>
                    
                    <div class="metrics-grid">
                        <div class="metric-card glass-card">
                            <i data-lucide="indian-rupee" style="color:var(--accent-primary);"></i>
                            <div>
                                <p class="metric-label">Rent</p>
                                <p class="metric-value">₹25,000 / mo</p>
                            </div>
                        </div>
                        <div class="metric-card glass-card">
                            <i data-lucide="shield" style="color:var(--accent-primary);"></i>
                            <div>
                                <p class="metric-label">Deposit</p>
                                <p class="metric-value">₹1,00,000</p>
                            </div>
                        </div>
                        <div class="metric-card glass-card">
                            <i data-lucide="square-dashed-bottom" style="color:var(--accent-primary);"></i>
                            <div>
                                <p class="metric-label">Built-up Area</p>
                                <p class="metric-value">1,200 sqft</p>
                            </div>
                        </div>
                    </div>

                    <h3 class="section-title">Amenities</h3>
                    <div class="amenities-grid">
                        <div class="amenity"><div class="amenity-icon"><i data-lucide="wifi"></i></div> High-Speed WiFi</div>
                        <div class="amenity"><div class="amenity-icon"><i data-lucide="wind"></i></div> Air Conditioning</div>
                        <div class="amenity"><div class="amenity-icon"><i data-lucide="tv"></i></div> Smart TV</div>
                        <div class="amenity"><div class="amenity-icon"><i data-lucide="car"></i></div> Reserved Parking</div>
                        <div class="amenity"><div class="amenity-icon"><i data-lucide="shield-check"></i></div> 24/7 Security</div>
                        <div class="amenity"><div class="amenity-icon"><i data-lucide="dumbbell"></i></div> Gymnasium</div>
                    </div>
                </div>

                <!-- Sidebar -->
                <div class="details-sidebar">
                    <div class="booking-card glass-card">
                        <h3>Schedule a Visit</h3>
                        <p style="color: var(--text-secondary); margin-bottom: 16px; font-size: 0.9rem;">Select a date to visit</p>
                        <input type="date" class="filter-input" style="width: 100%; margin-bottom: 16px;">
                        <button class="btn-primary" style="width: 100%; display: flex; justify-content: center; align-items: center; gap: 8px;">
                            <i data-lucide="calendar-check"></i> Book Slot
                        </button>
                        
                        <div style="height: 1px; background: var(--border-color); margin: 24px 0;"></div>
                        
                        <div class="owner-info">
                            <div class="owner-avatar"><i data-lucide="user"></i></div>
                            <div style="flex: 1;">
                                <h4>Rahul Sharma</h4>
                                <p style="font-size: 0.8rem; color: var(--text-secondary);">Property Owner</p>
                            </div>
                            <i data-lucide="badge-check" style="color: #14b8a6;" title="Verified"></i>
                        </div>
                        
                        <div style="display: flex; gap: 12px; margin-top: 16px;">
                            <button class="btn-outline" style="flex: 1; display:flex; justify-content:center; align-items:center; gap:8px;">
                                <i data-lucide="phone"></i> Call
                            </button>
                            <button class="btn-primary" style="flex: 1; display:flex; justify-content:center; align-items:center; gap:8px;">
                                <i data-lucide="message-circle"></i> Chat
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderAdmin(container) {
    container.innerHTML = `
        <div class="admin-page container section-margin">
            <div class="section-header">
                <h2>Admin Dashboard</h2>
                <div style="display:flex; gap:12px;">
                    <button class="btn-outline"><i data-lucide="download"></i> Export Data</button>
                    <button class="btn-primary"><i data-lucide="plus"></i> Add Listing</button>
                </div>
            </div>
            
            <!-- Analytics Cards -->
            <div class="metrics-grid">
                <div class="metric-card glass-card">
                    <i data-lucide="users" style="color:var(--accent-primary);"></i>
                    <div>
                        <p class="metric-label">Total Users</p>
                        <p class="metric-value">12,450</p>
                    </div>
                </div>
                <div class="metric-card glass-card">
                    <i data-lucide="home" style="color:#8b5cf6;"></i>
                    <div>
                        <p class="metric-label">Active Listings</p>
                        <p class="metric-value">3,240</p>
                    </div>
                </div>
                <div class="metric-card glass-card">
                    <i data-lucide="indian-rupee" style="color:#14b8a6;"></i>
                    <div>
                        <p class="metric-label">Monthly Revenue</p>
                        <p class="metric-value">₹4.2L</p>
                    </div>
                </div>
            </div>
            
            <!-- Listings Table -->
            <div class="glass-card" style="padding: 24px; overflow-x: auto;">
                <h3 style="margin-bottom: 20px;">Recent Property Listings</h3>
                <table style="width: 100%; border-collapse: collapse; text-align: left;">
                    <thead>
                        <tr style="border-bottom: 1px solid var(--border-color); color: var(--text-muted);">
                            <th style="padding: 12px;">Property ID</th>
                            <th style="padding: 12px;">Location</th>
                            <th style="padding: 12px;">Type</th>
                            <th style="padding: 12px;">Rent</th>
                            <th style="padding: 12px;">Status</th>
                            <th style="padding: 12px;">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid var(--border-color);">
                            <td style="padding: 12px;">#PR-10204</td>
                            <td style="padding: 12px;">Indiranagar, Bengaluru</td>
                            <td style="padding: 12px;">2 BHK Flat</td>
                            <td style="padding: 12px;">₹25,000</td>
                            <td style="padding: 12px;"><span class="badge" style="background:#ccfbf1; color:#0f766e; border:1px solid #ccfbf1;">Active</span></td>
                            <td style="padding: 12px; display:flex; gap:8px;">
                                <button class="btn-icon" style="width:32px; height:32px;" title="Edit"><i data-lucide="edit-2" style="width:16px;"></i></button>
                                <button class="btn-icon" style="width:32px; height:32px; color:#ef4444;" title="Delete"><i data-lucide="trash-2" style="width:16px;"></i></button>
                            </td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-color);">
                            <td style="padding: 12px;">#PR-10205</td>
                            <td style="padding: 12px;">Koramangala, Bengaluru</td>
                            <td style="padding: 12px;">Men's PG</td>
                            <td style="padding: 12px;">₹12,000</td>
                            <td style="padding: 12px;"><span class="badge" style="background:#fef08a; color:#854d0e; border:1px solid #fef08a;">Pending</span></td>
                            <td style="padding: 12px; display:flex; gap:8px;">
                                <button class="btn-icon" style="width:32px; height:32px;" title="Edit"><i data-lucide="edit-2" style="width:16px;"></i></button>
                                <button class="btn-icon" style="width:32px; height:32px; color:#ef4444;" title="Delete"><i data-lucide="trash-2" style="width:16px;"></i></button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}
