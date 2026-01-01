// Function to get URL query parameters
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Function to format date
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Function to format currency
function formatCurrency(amount) {
    if (amount === null || amount === undefined) return 'N/A';
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Function to show error message
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.querySelector('p').textContent = message;
    errorDiv.style.display = 'block';
}

// Function to hide error message
function hideError() {
    document.getElementById('error-message').style.display = 'none';
}

// Main function to load invoice details
async function loadInvoiceDetails() {
    const trxref = getQueryParam('trxref');
    const reference = getQueryParam('reference');

    // Display transaction and invoice references
    document.getElementById('transaction-ref').textContent = trxref || 'N/A';
    document.getElementById('invoice-ref').textContent = reference || 'N/A';

    if (!reference) {
        showError('No payment reference provided in the URL.');
        return;
    }

    try {
        // Fetch invoice details from backend
        const response = await fetch(`/public/invoice?reference=${encodeURIComponent(reference)}`);

        if (!response.ok) {
            if (response.status === 404) {
                showError('Payment or invoice not found. Please contact support.');
            } else {
                showError('Failed to load invoice details. Please try again later.');
            }
            return;
        }

        const data = await response.json();

        // Populate the page with data
        document.getElementById('invoice-number').textContent = data.invoiceNumber || 'N/A';
        document.getElementById('client-name').textContent = data.clientName || 'N/A';

        // Show amount and date if available
        if (data.amount !== null && data.amount !== undefined) {
            document.getElementById('payment-amount').textContent = formatCurrency(data.amount);
        } else {
            document.getElementById('amount-section').style.display = 'none';
        }

        if (data.date) {
            document.getElementById('payment-date').textContent = formatDate(data.date);
        } else {
            document.getElementById('date-section').style.display = 'none';
        }

        // Set download button href
        if (data.downloadUrl) {
            document.getElementById('download-btn').href = data.downloadUrl;
        } else {
            document.getElementById('download-btn').style.display = 'none';
        }

        hideError();

    } catch (error) {
        console.error('Error fetching invoice details:', error);
        showError('Network error. Please check your connection and try again.');
    }
}

// Load details when page loads
document.addEventListener('DOMContentLoaded', loadInvoiceDetails);