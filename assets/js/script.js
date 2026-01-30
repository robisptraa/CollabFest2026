// Booking Widget Tab Switching
function switchTab(type) {
    // Update Active Tab Button
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Find the button that was clicked (or matches the type) and add active class
    // In a real app we might pass 'event' but here we just match by onclick attribute text for simplicity
    // or just assume the user clicked one. 
    // Actually, let's look for the button that has the onclick handler for this type
    const activeBtn = Array.from(buttons).find(btn => btn.getAttribute('onclick').includes(type));
    if (activeBtn) activeBtn.classList.add('active');

    // Update Form Content
    const form = document.getElementById('bookingForm');
    let content = '';

    if (type === 'hotel') {
        content = `
            <div class="input-group">
                <label>Location</label>
                <input type="text" placeholder="Where do you want to stay?">
            </div>
            <div class="input-group">
                <label>Check-in</label>
                <input type="date">
            </div>
            <div class="input-group">
                <label>Guests</label>
                <select>
                    <option>1 Adult</option>
                    <option>2 Adults</option>
                    <option>Family (2+2)</option>
                </select>
            </div>
            <button type="submit" class="btn-search"><i class="fas fa-search"></i> Search Hotels</button>
        `;
    } else if (type === 'destination') {
        content = `
            <div class="input-group">
                <label>Destination</label>
                <select>
                    <option>Green Canyon</option>
                    <option>Pangandaran Beach</option>
                    <option>Batu Karas</option>
                    <option>Citumang</option>
                </select>
            </div>
            <div class="input-group">
                <label>Date</label>
                <input type="date">
            </div>
            <div class="input-group">
                <label>Participants</label>
                <input type="number" min="1" value="2">
            </div>
            <button type="submit" class="btn-search"><i class="fas fa-search"></i> Find Tours</button>
        `;
    } else if (type === 'food') {
        content = `
            <div class="input-group">
                <label>Cuisine / Dish</label>
                <input type="text" placeholder="Seafood, Sundanese, etc.">
            </div>
            <div class="input-group">
                <label>Area</label>
                <select>
                    <option>East Coast (Pantai Timur)</option>
                    <option>West Coast (Pantai Barat)</option>
                    <option>Pasar Ikan (Fish Market)</option>
                </select>
            </div>
            <button type="submit" class="btn-search"><i class="fas fa-search"></i> Find Food</button>
        `;
    }

    form.innerHTML = content;
}

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.85)';
        navbar.style.boxShadow = 'none';
    }
});
