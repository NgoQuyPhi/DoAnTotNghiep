
var addresses = window.addresses
var editingAddressId = null;

// Initialize
renderAddresses();

// Render all addresses
function renderAddresses() {
    var container = document.getElementById('addressesList');
    container.innerHTML = '';
    
    addresses.forEach(function(address) {
        var addressCard = document.createElement('div');
        addressCard.className = 'address-card' + (address.isDefault ? ' default' : '');
        addressCard.innerHTML = 
        '<div class="address-header">' +
        '<div class="address-label">' +
        '<span>📍</span>' +
        '<span>' + address.label + '</span>' +
        (address.isDefault ? '<span class="default-badge">Default</span>' : '') +
        '</div>' +
        '<div class="address-actions">' +
        (!address.isDefault ? '<button class="icon-btn default" onclick="setDefault(' + address.id + ')" title="Set as default">⭐</button>' : '') +
        '<button class="icon-btn edit" onclick="editAddress(' + address.id + ')" title="Edit">✏️</button>' +
        '<button class="icon-btn delete" onclick="deleteAddress(' + address.id + ')" title="Delete">🗑️</button>' +
        '</div>' +
        '</div>' +
        '<div class="address-content">' +
        address.street + '<br>' +
        address.city +'</div>';
        container.appendChild(addressCard);
    });
}

// Add new address
function addNewAddress() {
    editingAddressId = null;
    var container = document.getElementById('addressesList');
    
    var form = document.createElement('div');
    form.className = 'address-form';
    form.innerHTML = 
    `<div class="section-title" style="margin-bottom: 15px; border: none; padding: 0;">
        <span>➕</span>
        <span>New Address</span>
    </div>

    <div class="form-group">
        <label>Address Label</label>
        <div class="input-wrapper">
            <span class="input-icon">🏷️</span>
            <input type="text" id="newLabel" placeholder="e.g., Home, Work, Other">
        </div>
    </div>
    
    <div class="form-group">
        <label>Street Address</label>
        <div class="input-wrapper">
            <span class="input-icon">🏠</span>
            <input type="text" id="newStreet" placeholder="123 Main Street">
        </div>
    </div>
    
    <div class="form-row">
        <div class="form-group">
            <label>City</label>
            <div class="input-wrapper">
                <span class="input-icon">🏙️</span>
                <input type="text" id="newCity" placeholder="City">
            </div>
        </div>

        <div class="form-group">
            <label>State/Province</label>
            <div class="input-wrapper">
                <span class="input-icon">📍</span>
                <input type="text" id="newState" placeholder="State">
            </div>
        </div>
    <div>

    <div class="form-actions-inline">
        <button type="button" class="btn btn-secondary btn-small" onclick="cancelAddressEdit()">Cancel</button>
        <button type="button" class="btn btn-primary btn-small" onclick="saveAddress()">Save Address</button>
    </div>
    `;
    container.insertBefore(form, container.firstChild);
}

// Edit address
function editAddress(id) {
    editingAddressId = id;
    var address = addresses.find(function(a) { return a.id === id; });
    if (!address) return;
    
    var container = document.getElementById('addressesList');
    
    var form = document.createElement('div');
    form.className = 'address-form';
    form.innerHTML = 
    `<div class="section-title" style="margin-bottom: 15px; border: none; padding: 0;">
        <span>➕</span>
        <span>New Address</span>
    </div>

    <div class="form-group">
        <label>Address Label</label>
        <div class="input-wrapper">
            <span class="input-icon">🏷️</span>
            <input type="text" id="newLabel" placeholder="e.g., Home, Work, Other">
        </div>
    </div>
    
    <div class="form-group">
        <label>Street Address</label>
        <div class="input-wrapper">
            <span class="input-icon">🏠</span>
            <input type="text" id="newStreet" placeholder="123 Main Street">
        </div>
    </div>
    
    <div class="form-row">
        <div class="form-group">
            <label>City</label>
            <div class="input-wrapper">
                <span class="input-icon">🏙️</span>
                <input type="text" id="newCity" placeholder="City">
            </div>
        </div>

        <div class="form-group">
            <label>State/Province</label>
            <div class="input-wrapper">
                <span class="input-icon">📍</span>
                <input type="text" id="newState" placeholder="State">
            </div>
        </div>
    <div>

    <div class="form-actions-inline">
        <button type="button" class="btn btn-secondary btn-small" onclick="cancelAddressEdit()">Cancel</button>
        <button type="button" class="btn btn-primary btn-small" onclick="saveAddress()">Save Address</button>
    </div>`;
    
    container.insertBefore(form, container.firstChild);
}

// Save address
function saveAddress() {
    var label = document.getElementById('newLabel').value;
    var street = document.getElementById('newStreet').value;
    var city = document.getElementById('newCity').value;
    var state = document.getElementById('newState').value;

    
    if (!label || !street || !city || !state) {
        alert('Please fill in all address fields');
        return;
    }
    
    if (editingAddressId) {
        // Update existing
        var address = addresses.find(function(a) { return a.id === editingAddressId; });
        address.label = label;
        address.street = street;
        address.city = city;
        address.state = state;

    } else {
        // Add new
        var newId = Math.max.apply(Math, addresses.map(function(a) { return a.id; })) + 1;
        addresses.push({
            id: newId,
            label: label,
            street: street,
            city: city,
            state: state,
            isDefault: addresses.length === 0
        });
    }
    
    cancelAddressEdit();
    renderAddresses();
    showNotification();
}

// Cancel address edit
function cancelAddressEdit() {
    editingAddressId = null;
    var form = document.querySelector('.address-form');
    if (form) {
        form.remove();
    }
}

// Set default address
function setDefault(id) {
    addresses.forEach(function(address) {
        address.isDefault = address.id === id;
    });
    renderAddresses();
    showNotification();
}

// Delete address
function deleteAddress(id) {
    if (confirm('Are you sure you want to delete this address?')) {
        addresses = addresses.filter(function(address) { return address.id !== id; });
        
        // Set first address as default if deleted address was default
        if (addresses.length > 0 && !addresses.some(function(a) { return a.isDefault; })) {
            addresses[0].isDefault = true;
        }
        
        renderAddresses();
        showNotification();
    }
}

// Save changes
function saveChanges(event) {
    event.preventDefault();
    
    var firstName = document.getElementById('firstName').value;
    var lastName = document.getElementById('lastName').value;
    var email = document.getElementById('email').value;
    var phone = document.getElementById('phone').value;
    
    // Update display
    document.getElementById('displayName').textContent = firstName + ' ' + lastName;
    document.getElementById('displayEmail').textContent = email;
    
    var userData = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: phone,
        addresses: addresses
    };
    
    console.log('Saving user data:', userData);
    showNotification();
}

// Cancel edit
function cancelEdit() {
    if (confirm('Are you sure you want to discard your changes?')) {
        window.history.back();
    }
}

// Show notification
function showNotification() {
    var notification = document.getElementById('successNotification');
    notification.classList.add('show');
    setTimeout(function() {
        notification.classList.remove('show');
    }, 3000);
}

// Change avatar
function changeAvatar(event) {
    var file = event.target.files[0];
    if (file) {
        var emojis = ['👤', '😀', '😎', '🎨', '🚀', '⭐', '🎯', '💼', '🎮', '🌟'];
        var randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        document.getElementById('profileAvatar').innerHTML = randomEmoji + 
        '<div class="avatar-upload">' +
        '<label for="avatarUpload" style="cursor: pointer;">📷</label>' +
        '<input type="file" id="avatarUpload" accept="image/*" onchange="changeAvatar(event)">' +
        '</div>';
        showNotification();
    }
}

