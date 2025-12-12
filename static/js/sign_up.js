// Password visibility toggle

function togglePassword(fieldId) {
    var field = document.getElementById(fieldId);
    if (field.type === 'password') {
        field.type = 'text';
    } else {
        field.type = 'password';
    }
}

// Password strength checker
document.getElementById('password').addEventListener('input', function(e) {
    var password = e.target.value;
    var strength = 0;
    var strengthBar = document.getElementById('strengthBar');
    var strengthText = document.getElementById('strengthText');
    
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    
    var colors = ['#ef4444', '#f59e0b', '#eab308', '#10b981'];
    var texts = ['Weak', 'Fair', 'Good', 'Strong'];
    var widths = ['25%', '50%', '75%', '100%'];
    
    if (password.length === 0) {
        strengthBar.style.width = '0';
        strengthText.textContent = '';
    } else {
        strengthBar.style.width = widths[strength - 1];
        strengthBar.style.backgroundColor = colors[strength - 1];
        strengthText.textContent = 'Password strength: ' + texts[strength - 1];
        strengthText.style.color = colors[strength - 1];
    }
});

// Form submission
function handleSignup(e) {
    e.preventDefault();
    
    var firstName = document.getElementById('firstName').value;
    var lastName = document.getElementById('lastName').value;
    var email = document.getElementById('email').value;
    var phone = document.getElementById('phone').value;
    var password = document.getElementById('password').value;
    var confirmPassword = document.getElementById('confirmPassword').value;
    var terms = document.getElementById('terms').checked;

    
    var errorMessage = document.getElementById('errorMessage');
    var successMessage = document.getElementById('successMessage');
    
    // Reset messages
    errorMessage.classList.remove('show');
    successMessage.classList.remove('show');
    
    // Validation
    if (password !== confirmPassword) {
        errorMessage.textContent = 'Passwords do not match!';
        errorMessage.classList.add('show');
        return;
    }
    
    if (password.length < 8) {
        errorMessage.textContent = 'Password must be at least 8 characters long!';
        errorMessage.classList.add('show');
        return;
    }
    
    if (!terms) {
        errorMessage.textContent = 'You must agree to the Terms of Service!';
        errorMessage.classList.add('show');
        return;
    }
    
    // Disable button
    var signupBtn = document.getElementById('signupBtn');
    signupBtn.disabled = true;
    signupBtn.textContent = 'Creating Account...';
    
    // Simulate API call
    setTimeout(function() {
        // Create user object
        var userData = {
            firstName: firstName,
            name: lastName,
            email: email,
            phone: phone,
            password: password
        };
        // Send data to server (replace URL with actual endpoint)
        apiFetch('/user/sign_up', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        }).then(response => {
            console.log('message', response.message);
            successMessage.classList.add('show');
            setTimeout(function() {
                window.location.href = '/login';
            }, 2000);
        }).catch(error => {
            errorMessage.textContent = error.message;
            errorMessage.classList.add('show');
        }).finally(() => {
            // Re-enable button
            signupBtn.disabled = false;
            signupBtn.textContent = 'Create Account';
        });
    }, 1500);
}

// Social signup
function socialSignup(provider) {
    alert('Sign up with ' + provider + ' - This would connect to ' + provider + ' OAuth');
}
async function apiFetch(url, options = {}) {
  const response = await fetch(url, options);

  // Nếu status không phải 2xx thì ném lỗi
  if (!response.ok) {
    let errorMessage = `HTTP error! Status: ${response.status}`;
    try {
      // Nếu server trả về JSON có field "err"
      const errData = await response.json();
      if (errData.err) {
        errorMessage = errData.err;
      }
    } catch (e) {
      // Nếu không parse được JSON thì giữ nguyên message
    }
    throw new Error(errorMessage);
  }

  // Nếu thành công thì parse JSON
  return response.json();
}