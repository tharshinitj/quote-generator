// API Base URL
const API_BASE = 'http://localhost:5000/api';

// DOM Elements
const getQuoteBtn = document.getElementById('getQuoteBtn');
const shareQuoteBtn = document.getElementById('shareQuoteBtn');
const copyQuoteBtn = document.getElementById('copyQuoteBtn');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const historyList = document.getElementById('historyList');
const searchInput = document.getElementById('searchInput');
const totalQuotesEl = document.getElementById('totalQuotes');
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

// Current quote state
let currentQuote = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  loadStats();
  loadHistory();
});

// Event Listeners Setup
function setupEventListeners() {
  getQuoteBtn.addEventListener('click', fetchAndDisplayQuote);
  shareQuoteBtn.addEventListener('click', shareQuote);
  copyQuoteBtn.addEventListener('click', copyToClipboard);
  clearHistoryBtn.addEventListener('click', clearHistory);
  searchInput.addEventListener('input', filterHistory);

  tabButtons.forEach(button => {
    button.addEventListener('click', switchTab);
  });
}

// Fetch Quote from API
async function fetchAndDisplayQuote() {
  try {
    getQuoteBtn.disabled = true;
    getQuoteBtn.classList.add('loading');
    getQuoteBtn.textContent = '';

    const response = await fetch(`${API_BASE}/quote`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.success && data.quote) {
      currentQuote = data.quote;
      displayQuote(data.quote);
      enableShareButtons();
      loadStats();
      loadHistory();
    } else {
      showError('Failed to fetch quote. Please try again.');
    }
  } catch (error) {
    console.error('Error fetching quote:', error);
    showError('Unable to fetch quote. Please check your connection and try again.');
  } finally {
    getQuoteBtn.disabled = false;
    getQuoteBtn.classList.remove('loading');
    getQuoteBtn.textContent = 'Get New Quote';
  }
}

// Display Quote on UI
function displayQuote(quote) {
  quoteText.textContent = `"${quote.text}"`;
  quoteAuthor.textContent = `— ${quote.author || 'Unknown'}`;

  // Add animation
  quoteText.style.animation = 'none';
  setTimeout(() => {
    quoteText.style.animation = 'slideUp 0.6s ease-out';
  }, 10);
}

// Enable share buttons
function enableShareButtons() {
  shareQuoteBtn.disabled = false;
  copyQuoteBtn.disabled = false;
}

// Share Quote on Social Media
function shareQuote() {
  if (!currentQuote) return;

  const text = `"${currentQuote.text}" — ${currentQuote.author || 'Unknown'}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text + ' #QuoteGenerator')}`;

  window.open(twitterUrl, '_blank', 'width=600,height=400');
}

// Copy Quote to Clipboard
async function copyToClipboard() {
  if (!currentQuote) return;

  const text = `"${currentQuote.text}" — ${currentQuote.author || 'Unknown'}`;

  try {
    await navigator.clipboard.writeText(text);
    showNotification('Quote copied to clipboard!');
  } catch (err) {
    console.error('Failed to copy:', err);
    showNotification('Failed to copy to clipboard', 'error');
  }
}

// Load Quote History
async function loadHistory() {
  try {
    const response = await fetch(`${API_BASE}/history?limit=50`);
    const data = await response.json();

    if (data.success && data.history) {
      displayHistory(data.history);
    }
  } catch (error) {
    console.error('Error loading history:', error);
  }
}

// Display History
function displayHistory(quotes) {
  if (quotes.length === 0) {
    historyList.innerHTML = '<p class="empty-message">No quotes in history yet. Fetch a quote to get started!</p>';
    return;
  }

  historyList.innerHTML = quotes.map(quote => `
    <div class="history-item" data-id="${quote.id}">
      <div class="history-item-text">"${quote.text}"</div>
      <div class="history-item-author">— ${quote.author || 'Unknown'}</div>
      <div class="history-item-date">${formatDate(quote.fetched_at)}</div>
      <div class="history-item-actions">
        <button class="btn-copy" onclick="copyHistoryQuote('${quote.text}', '${quote.author || 'Unknown'}')">
          📋 Copy
        </button>
        <button class="btn-delete" onclick="deleteQuote(${quote.id})">
          🗑️ Delete
        </button>
      </div>
    </div>
  `).join('');
}

// Copy Quote from History
async function copyHistoryQuote(text, author) {
  const fullText = `"${text}" — ${author}`;
  try {
    await navigator.clipboard.writeText(fullText);
    showNotification('Quote copied to clipboard!');
  } catch (err) {
    console.error('Failed to copy:', err);
    showNotification('Failed to copy to clipboard', 'error');
  }
}

// Delete a Quote
async function deleteQuote(id) {
  if (!confirm('Are you sure you want to delete this quote?')) {
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/quote/${id}`, {
      method: 'DELETE'
    });

    const data = await response.json();

    if (data.success) {
      showNotification('Quote deleted successfully');
      loadHistory();
      loadStats();
    }
  } catch (error) {
    console.error('Error deleting quote:', error);
    showNotification('Failed to delete quote', 'error');
  }
}

// Clear All History
async function clearHistory() {
  if (!confirm('Are you sure you want to clear all quote history? This cannot be undone.')) {
    return;
  }

  try {
    clearHistoryBtn.disabled = true;
    const response = await fetch(`${API_BASE}/clear-history`, {
      method: 'POST'
    });

    const data = await response.json();

    if (data.success) {
      showNotification(`Cleared ${data.deletedCount} quotes from history`);
      loadHistory();
      loadStats();
    }
  } catch (error) {
    console.error('Error clearing history:', error);
    showNotification('Failed to clear history', 'error');
  } finally {
    clearHistoryBtn.disabled = false;
  }
}

// Filter History
function filterHistory() {
  const searchTerm = searchInput.value.toLowerCase();
  const historyItems = document.querySelectorAll('.history-item');

  historyItems.forEach(item => {
    const text = item.querySelector('.history-item-text').textContent.toLowerCase();
    const author = item.querySelector('.history-item-author').textContent.toLowerCase();

    if (text.includes(searchTerm) || author.includes(searchTerm)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// Load Statistics
async function loadStats() {
  try {
    const response = await fetch(`${API_BASE}/stats`);
    const data = await response.json();

    if (data.success) {
      totalQuotesEl.textContent = data.stats.totalQuotes;
    }
  } catch (error) {
    console.error('Error loading stats:', error);
  }
}

// Switch Tabs
function switchTab(event) {
  const tabName = event.target.getAttribute('data-tab');

  // Remove active class from all buttons and contents
  tabButtons.forEach(btn => btn.classList.remove('active'));
  tabContents.forEach(content => content.classList.remove('active'));

  // Add active class to clicked button and corresponding content
  event.target.classList.add('active');
  document.getElementById(`${tabName}-tab`).classList.add('active');
}

// Utility Functions

// Format Date
function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) {
    return 'Just now';
  } else if (diffMins < 60) {
    return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  } else if (diffDays < 7) {
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  } else {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}

// Show Notification
function showNotification(message, type = 'success') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#48bb78' : '#f56565'};
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    animation: slideInLeft 0.3s ease-out;
  `;

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideUp 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Show Error
function showError(message) {
  showNotification(message, 'error');
}
