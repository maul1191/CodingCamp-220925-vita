// Shared JS for both pages

// Form Validation and Submission (Home Page Only)
const contactForm = document.getElementById('contactForm');
const submitInfo = document.getElementById('submitInfo');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validation
        let isValid = true;
        let errorMsg = '';

        if (name.length < 2) {
            isValid = false;
            errorMsg += 'Name must be at least 2 characters.\n';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            isValid = false;
            errorMsg += 'Invalid email format.\n';
        }
        if (!/^[0-9]{10,}$/.test(phone)) {
            isValid = false;
            errorMsg += 'Phone must be at least 10 digits.\n';
        }
        if (message.length < 10) {
            isValid = false;
            errorMsg += 'Message must be at least 10 characters.\n';
        }

        if (!isValid) {
            alert('Validation Errors:\n' + errorMsg);
            return;
        }

        // Show submitted values
        document.getElementById('showName').textContent = name;
        document.getElementById('showEmail').textContent = email;
        document.getElementById('showPhone').textContent = phone;
        document.getElementById('showMessage').textContent = message;
        submitInfo.style.display = 'block';
        contactForm.reset(); // Reset form
        submitInfo.scrollIntoView({ behavior: 'smooth' });
    });
}

// Function to hide submit info (called from HTML onclick)
function hideSubmitInfo() {
    submitInfo.style.display = 'none';
}