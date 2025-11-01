// Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// DOM Elements
const openCallbackModalBtn = document.getElementById('openCallbackModal');
const closeModalBtn = document.getElementById('closeModal');
const callbackModal = document.getElementById('callbackModal');
const callbackForm = document.getElementById('callbackForm');
const phoneNumberInput = document.getElementById('phoneNumber');
const phoneError = document.getElementById('phoneError');
const submitButton = document.getElementById('submitCallback');
const successMessage = document.getElementById('successMessage');
const confirmedNumber = document.getElementById('confirmedNumber');
const vapiTalkButton = document.getElementById('vapiTalkButton');

// Modal Functions
function openModal() {
    callbackModal.classList.add('active');
    phoneNumberInput.focus();
}

function closeModal() {
    callbackModal.classList.remove('active');
    resetForm();
}

function resetForm() {
    callbackForm.reset();
    phoneError.textContent = '';
    phoneNumberInput.classList.remove('error');
    successMessage.style.display = 'none';
    callbackForm.style.display = 'block';
    submitButton.disabled = false;
    submitButton.classList.remove('loading');
}

// Phone Number Validation
function validatePhoneNumber(phone) {
    // Remove all non-digit characters except +
    phone = phone.trim().replace(/[^\d+]/g, '');

    // Check if starts with +
    if (!phone.startsWith('+')) {
        // If it's just digits, add + at the beginning
        if (/^\d+$/.test(phone)) {
            phone = '+' + phone;
        } else {
            return { valid: false, error: 'Phone number must start with + (e.g., +919876543210)' };
        }
    }

    // Check minimum length (country code + number)
    if (phone.length < 10) {
        return { valid: false, error: 'Phone number is too short' };
    }

    // Check maximum length
    if (phone.length > 16) {
        return { valid: false, error: 'Phone number is too long' };
    }

    // Check if all characters after + are digits
    if (!/^\+\d+$/.test(phone)) {
        return { valid: false, error: 'Phone number can only contain digits after +' };
    }

    return { valid: true, phone: phone, error: null };
}

// Format phone number for display
function formatPhoneNumber(phone) {
    if (!phone) return '';

    // Remove + for processing
    const digits = phone.replace('+', '');

    // Indian format: +91 98765 43210
    if (phone.startsWith('+91') && digits.length === 12) {
        return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
    }

    // US format: +1 (987) 654-3210
    if (phone.startsWith('+1') && digits.length === 11) {
        return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    }

    // Default: +XX XXXXX...
    if (digits.length > 5) {
        return `+${digits.slice(0, 2)} ${digits.slice(2)}`;
    }

    return phone;
}

// Make API Call to Request Callback
async function requestCallback(phoneNumber) {
    try {
        const response = await fetch(`${API_BASE_URL}/request-callback`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ phoneNumber })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to request callback');
        }

        return data;
    } catch (error) {
        console.error('Error requesting callback:', error);
        throw error;
    }
}

// Show Success Message
function showSuccess(phoneNumber) {
    callbackForm.style.display = 'none';
    successMessage.style.display = 'block';
    confirmedNumber.textContent = formatPhoneNumber(phoneNumber);

    // Auto-close modal after 3 seconds
    setTimeout(() => {
        closeModal();
    }, 3000);
}

// Show Error
function showError(message) {
    phoneError.textContent = message;
    phoneNumberInput.classList.add('error');
}

// Event Listeners
openCallbackModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);

// Close modal on backdrop click
callbackModal.addEventListener('click', (e) => {
    if (e.target === callbackModal) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && callbackModal.classList.contains('active')) {
        closeModal();
    }
});

// Input validation on type
phoneNumberInput.addEventListener('input', () => {
    phoneError.textContent = '';
    phoneNumberInput.classList.remove('error');
});

// Form submission
callbackForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const phoneValue = phoneNumberInput.value;

    // Validate phone number
    const validation = validatePhoneNumber(phoneValue);

    if (!validation.valid) {
        showError(validation.error);
        return;
    }

    // Disable submit button and show loading
    submitButton.disabled = true;
    submitButton.classList.add('loading');

    try {
        // Make API call
        const result = await requestCallback(validation.phone);

        console.log('Callback requested successfully:', result);

        // Show success message
        showSuccess(validation.phone);

    } catch (error) {
        // Show error
        showError(error.message || 'Failed to request callback. Please try again.');

        // Re-enable submit button
        submitButton.disabled = false;
        submitButton.classList.remove('loading');
    }
});

// Vapi Talk Button
vapiTalkButton.addEventListener('click', () => {
    // The Vapi widget should handle this automatically
    // But you can add custom logic here if needed
    console.log('Vapi talk button clicked');

    // Optionally trigger the Vapi widget programmatically
    // (requires Vapi SDK initialization)
});

// Phone number auto-formatting on blur
phoneNumberInput.addEventListener('blur', () => {
    const value = phoneNumberInput.value.trim();
    if (value) {
        const validation = validatePhoneNumber(value);
        if (validation.valid) {
            phoneNumberInput.value = validation.phone;
        }
    }
});

// Placeholder animation (optional)
let placeholderIndex = 0;
const placeholders = [
    '+91 98765 43210',
    '+1 (555) 123-4567',
    '+44 20 7123 4567'
];

// Rotate placeholder every 3 seconds
setInterval(() => {
    placeholderIndex = (placeholderIndex + 1) % placeholders.length;
    phoneNumberInput.setAttribute('placeholder', placeholders[placeholderIndex]);
}, 3000);

// Log when page loads
console.log('Voice Assistant Frontend Loaded');
console.log('API Base URL:', API_BASE_URL);
console.log('Vapi Widget should be loaded via CDN');
