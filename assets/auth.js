document.addEventListener('DOMContentLoaded', () => {
    // Check if already logged in
    const user = localStorage.getItem('finauth_user');
    if (user) {
        window.location.href = 'dashboard.html';
        return;
    }

    // Elements
    const loader = document.getElementById('check-container');
    const formContainer = document.getElementById('onboarding-container');
    const countrySelect = document.getElementById('country');
    const aadhaarGroup = document.getElementById('aadhaar-group');
    const aadhaarInput = document.getElementById('aadhaar');
    const form = document.getElementById('onboarding-form');

    // Simulate "Checking Account" delay
    setTimeout(() => {
        // Fade out loader
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.classList.add('hidden');
            loader.style.display = 'none'; // Force hide
            
            // Show form
            formContainer.classList.remove('hidden');
            formContainer.classList.add('animate-fade-up');
        }, 500);
    }, 2000);

    // Toggle Aadhaar Field
    window.toggleAadhaar = function() {
        if (countrySelect.value === 'India') {
            aadhaarGroup.classList.remove('hidden');
            aadhaarInput.setAttribute('required', 'true');
        } else {
            aadhaarGroup.classList.add('hidden');
            aadhaarInput.removeAttribute('required');
            aadhaarInput.value = '';
        }
    };

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const country = countrySelect.value;
        const kyc = document.getElementById('kyc-status').value;
        const aadhaar = aadhaarInput.value;

        // Simple Validation
        if (country === 'India') {
            if (aadhaar.length !== 12 || isNaN(aadhaar)) {
                alert('Please enter a valid 12-digit Aadhaar number');
                return;
            }
        }

        const profile = {
            name: name,
            country: country,
            kyc: kyc,
            aadhaar: country === 'India' ? aadhaar : null,
            id: 'user_' + Math.floor(Math.random() * 10000),
            joined: new Date().toISOString()
        };

        // Save and Redirect
        localStorage.setItem('finauth_user', JSON.stringify(profile));
        
        // Button loading state
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerHTML = '<span class="material-icons-round animate-spin" style="font-size: 1.2rem;">refresh</span> Creating...';
        btn.disabled = true;

        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    });
});
