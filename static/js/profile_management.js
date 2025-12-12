function switchTab(tabName) {
    // Remove active class from all tabs and contents
    var tabs = document.querySelectorAll('.tab');
    var contents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(function(tab) {
        tab.classList.remove('active');
    });
    
    contents.forEach(function(content) {
        content.classList.remove('active');
    });
    
    // Add active class to selected tab
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

function showSuccess() {
    var message = document.getElementById('successMessage');
    message.classList.add('show');
    setTimeout(function() {
        message.classList.remove('show');
    }, 3000);
}

function savePersonalInfo(e) {
    e.preventDefault();
    
    var firstName = document.getElementById('firstName').value;
    var lastName = document.getElementById('lastName').value;
    var email = document.getElementById('email').value;
    
    // Update display
    document.getElementById('displayName').textContent = firstName + ' ' + lastName;
    document.getElementById('displayEmail').textContent = email;
    
    showSuccess();
}

function changePassword(e) {
    e.preventDefault();
    
    var newPassword = document.getElementById('newPassword').value;
    var confirmPassword = document.getElementById('confirmPassword').value;
    
    if (newPassword !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    showSuccess();
    
    // Clear password fields
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
}

function saveNotifications() {
    showSuccess();
}

function changePhoto() {
    var emojis = ['👤', '😀', '😎', '🎨', '🚀', '⭐', '🎯', '💼', '🎮', '🌟'];
    var randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    document.getElementById('profileAvatar').textContent = randomEmoji;
    showSuccess();
}

function deleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone!')) {
        alert('Account deletion process initiated. You will receive a confirmation email.');
    }
}
