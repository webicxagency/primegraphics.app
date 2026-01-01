// Function to get URL query parameters
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Function to show error details
function showErrorDetails(message) {
    const errorDiv = document.getElementById('error-details');
    document.getElementById('error-text').textContent = message;
    errorDiv.style.display = 'block';
}

// Main function to load details
function loadErrorDetails() {
    const trxref = getQueryParam('trxref');
    const reference = getQueryParam('reference');

    // Display transaction and references
    document.getElementById('transaction-ref').textContent = trxref || 'N/A';
    document.getElementById('reference').textContent = reference || 'N/A';

    // Check if there's an error message in URL
    const error = getQueryParam('error');
    if (error) {
        showErrorDetails(decodeURIComponent(error));
    }
}

// Load details when page loads
document.addEventListener('DOMContentLoaded', loadErrorDetails);