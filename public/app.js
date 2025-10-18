// Get API URL from localStorage or use default
let API_URL = localStorage.getItem('apiUrl') || 'http://localhost:3045';

// Update API URL input on page load
document.addEventListener('DOMContentLoaded', () => {
    const apiUrlInput = document.getElementById('api-url');
    apiUrlInput.value = API_URL;

    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab
            button.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });

    // Save settings
    document.getElementById('save-settings').addEventListener('click', () => {
        const apiUrl = apiUrlInput.value.trim();
        if (apiUrl) {
            API_URL = apiUrl;
            localStorage.setItem('apiUrl', apiUrl);
            showStatus('Settings saved successfully!', 'success');
        } else {
            showStatus('Please enter a valid API URL', 'error');
        }
    });

    // Track form submission
    document.getElementById('track-form').addEventListener('submit', handleTrackSubmit);
    
    // ISRC form submission
    document.getElementById('isrc-form').addEventListener('submit', handleIsrcSubmit);
});

// Extract track ID from Spotify URL or return as-is if already an ID
function extractTrackId(input) {
    input = input.trim();
    
    // Check if it's a full URL
    if (input.includes('spotify.com/track/')) {
        const match = input.match(/track\/([a-zA-Z0-9]+)/);
        return match ? match[1] : null;
    }
    
    // Assume it's already a track ID
    return input;
}

// Handle track form submission
async function handleTrackSubmit(e) {
    e.preventDefault();
    
    const input = document.getElementById('track-input').value;
    const trackId = extractTrackId(input);
    
    if (!trackId) {
        showStatus('Invalid track URL or ID', 'error');
        return;
    }
    
    showStatus('Processing your request...', 'loading');
    disableForm('track-form');
    
    try {
        const downloadUrl = `${API_URL}/track/${trackId}`;
        
        // Create a temporary link and trigger download
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showStatus('Download started! Your track should download shortly.', 'success');
        
        // Clear the form
        document.getElementById('track-input').value = '';
    } catch (error) {
        console.error('Error:', error);
        showStatus(`Error: ${error.message}`, 'error');
    } finally {
        enableForm('track-form');
    }
}

// Handle ISRC form submission
async function handleIsrcSubmit(e) {
    e.preventDefault();
    
    const isrc = document.getElementById('isrc-input').value.trim();
    
    if (!isrc) {
        showStatus('Please enter an ISRC code', 'error');
        return;
    }
    
    showStatus('Processing your request...', 'loading');
    disableForm('isrc-form');
    
    try {
        const downloadUrl = `${API_URL}/isrc/${isrc}`;
        
        // Create a temporary link and trigger download
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showStatus('Download started! Your track should download shortly.', 'success');
        
        // Clear the form
        document.getElementById('isrc-input').value = '';
    } catch (error) {
        console.error('Error:', error);
        showStatus(`Error: ${error.message}`, 'error');
    } finally {
        enableForm('isrc-form');
    }
}

// Show status message
function showStatus(message, type) {
    const statusDiv = document.getElementById('status-message');
    statusDiv.textContent = message;
    statusDiv.className = `status-message ${type}`;
    statusDiv.classList.remove('hidden');
    
    // Add loading spinner for loading state
    if (type === 'loading') {
        const spinner = document.createElement('div');
        spinner.className = 'spinner';
        statusDiv.insertBefore(spinner, statusDiv.firstChild);
    }
    
    // Auto-hide success/info messages after 5 seconds
    if (type === 'success' || type === 'info') {
        setTimeout(() => {
            statusDiv.classList.add('hidden');
        }, 5000);
    }
}

// Disable form during processing
function disableForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input, button');
    inputs.forEach(input => input.disabled = true);
}

// Enable form after processing
function enableForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input, button');
    inputs.forEach(input => input.disabled = false);
}
