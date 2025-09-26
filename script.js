// Global variables
let lastMessageCount = 0;
let username = '';
let isLoading = false;

// DOM elements
const usernameInput = document.getElementById('username');
const messageInput = document.getElementById('message');
const sendBtn = document.getElementById('sendBtn');
const chatMessages = document.getElementById('chatMessages');

// Initialize the chat application
document.addEventListener('DOMContentLoaded', function() {
    // Load saved username from localStorage
    const savedUsername = localStorage.getItem('chatUsername');
    if (savedUsername) {
        usernameInput.value = savedUsername;
        username = savedUsername;
    }
    
    // Set up event listeners
    setupEventListeners();
    
    // Load initial messages
    fetchMessages();
    
    // Set up auto-refresh
    setInterval(fetchMessages, 3000);
    
    // Focus on message input if username exists, otherwise on username
    if (username) {
        messageInput.focus();
    } else {
        usernameInput.focus();
    }
});

// Set up all event listeners
function setupEventListeners() {
    // Send button click
    sendBtn.addEventListener('click', sendMessage);
    
    // Enter key press on inputs
    usernameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            messageInput.focus();
        }
    });
    
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Save username on change
    usernameInput.addEventListener('input', function() {
        username = this.value.trim();
        localStorage.setItem('chatUsername', username);
    });
    
    // Auto-resize chat messages area
    window.addEventListener('resize', scrollToBottom);
}

// Send message function
async function sendMessage() {
    const currentUsername = usernameInput.value.trim();
    const message = messageInput.value.trim();
    
    // Validation
    if (!currentUsername) {
        showAlert('Please enter your username', 'error');
        usernameInput.focus();
        return;
    }
    
    if (!message) {
        showAlert('Please enter a message', 'error');
        messageInput.focus();
        return;
    }
    
    if (isLoading) {
        return;
    }
    
    // Disable send button and show loading
    setLoading(true);
    
    try {
        const formData = new FormData();
        formData.append('action', 'send');
        formData.append('uname', currentUsername);
        formData.append('msg', message);
        
        const response = await fetch('index.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            // Clear message input
            messageInput.value = '';
            
            // Immediately fetch new messages
            await fetchMessages();
            
            showAlert('Message sent!', 'success');
        } else {
            showAlert(result.message || 'Failed to send message', 'error');
        }
    } catch (error) {
        console.error('Error sending message:', error);
        showAlert('Network error. Please try again.', 'error');
    } finally {
        setLoading(false);
        messageInput.focus();
    }
}

// Fetch messages from server
async function fetchMessages() {
    try {
        const formData = new FormData();
        formData.append('action', 'fetch');
        
        const response = await fetch('index.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.messages) {
            displayMessages(result.messages);
        }
    } catch (error) {
        console.error('Error fetching messages:', error);
        // Don't show error for fetch failures to avoid spam
    }
}

// Display messages in the chat
function displayMessages(messages) {
    // Check if we have new messages
    if (messages.length === lastMessageCount) {
        return;
    }
    
    const wasScrolledToBottom = isScrolledToBottom();
    
    if (messages.length === 0) {
        chatMessages.innerHTML = '<div class="empty-state">No messages yet. Be the first to say hello! 👋</div>';
        return;
    }
    
    let html = '';
    messages.forEach(message => {
        const messageTime = formatTime(message.dt);
        const isCurrentUser = message.uname === username;
        
        html += `
            <div class="message ${isCurrentUser ? 'own-message' : ''}">
                <div class="message-header">
                    <span class="username">${escapeHtml(message.uname)}</span>
                    <span class="timestamp">${messageTime}</span>
                </div>
                <div class="message-content">
                    ${escapeHtml(message.msg)}
                </div>
            </div>
        `;
    });
    
    chatMessages.innerHTML = html;
    
    // Scroll to bottom if user was already at bottom or if new messages
    if (wasScrolledToBottom || messages.length > lastMessageCount) {
        scrollToBottom();
    }
    
    lastMessageCount = messages.length;
}

// Helper functions
function formatTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const messageDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    
    const timeString = date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
    
    if (messageDate.getTime() === today.getTime()) {
        return timeString;
    } else if (messageDate.getTime() === today.getTime() - 86400000) {
        return `Yesterday ${timeString}`;
    } else {
        return `${date.toLocaleDateString()} ${timeString}`;
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function scrollToBottom() {
    setTimeout(() => {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 100);
}

function isScrolledToBottom() {
    const threshold = 100;
    return chatMessages.scrollTop + chatMessages.clientHeight >= chatMessages.scrollHeight - threshold;
}

function setLoading(loading) {
    isLoading = loading;
    sendBtn.disabled = loading;
    sendBtn.textContent = loading ? 'Sending...' : 'Send';
    
    if (loading) {
        sendBtn.style.opacity = '0.6';
    } else {
        sendBtn.style.opacity = '1';
    }
}

function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    `;
    
    // Set background color based on type
    switch (type) {
        case 'success':
            alert.style.backgroundColor = '#10b981';
            break;
        case 'error':
            alert.style.backgroundColor = '#ef4444';
            break;
        default:
            alert.style.backgroundColor = '#3b82f6';
    }
    
    alert.textContent = message;
    document.body.appendChild(alert);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.remove();
                }
            }, 300);
        }
    }, 3000);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .own-message .message-content {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        margin-left: auto;
        margin-right: 20px;
    }
    
    .own-message .message-content::before {
        left: auto;
        right: -8px;
        border-left-color: #667eea;
        border-right: none;
    }
    
    .own-message .message-header {
        flex-direction: row-reverse;
    }
    
    .own-message .username {
        background: #4f46e5;
        color: white;
    }
`;
document.head.appendChild(style);