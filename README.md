# 🗨️ Group Chat Application - Complete Setup Guide
<img width="1920" height="1080" alt="Screenshot 2025-09-26 165428" src="https://github.com/user-attachments/assets/ed8398af-a602-42bb-b46a-ebf08a028648" />

## 📋 Prerequisites
- XAMPP installed (includes Apache, MySQL, PHP)
- Visual Studio Code installed
- Web browser (Chrome, Firefox, Edge, etc.)

## 🛠️ VS Code Extensions (Already Installed)
✅ **PHP Extension Pack** - Provides PHP language support, debugging, and IntelliSense  
✅ **Live Server** - Optional but helpful for development

## 🚀 Quick Start Guide

### Step 1: Start XAMPP Services
1. Open **XAMPP Control Panel** (Run as Administrator if needed)
2. Click **Start** for:
   - ✅ **Apache** (Web server)
   - ✅ **MySQL** (Database server)
3. Verify services are running (should show green status)

### Step 2: Create Database
1. Open your web browser
2. Navigate to: `http://localhost/phpmyadmin`
3. Click **New** to create a database
4. Enter database name: `chat_app`
5. Click **Create**
6. Select the `chat_app` database
7. Click **SQL** tab and run this query:
<img width="1920" height="1080" alt="Screenshot 2025-09-26 165419" src="https://github.com/user-attachments/assets/65042da7-15eb-4ae2-96ec-7a9cd1589039" />

```sql
CREATE TABLE chats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    uname VARCHAR(50) NOT NULL,
    msg TEXT NOT NULL,
    dt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Step 3: Open Project in VS Code
1. Open VS Code
2. Go to **File** → **Open Folder**
3. Navigate to: `C:\xampp\htdocs\group-chat-app\`
4. Click **Select Folder**

### Step 4: Configure VS Code for PHP (Optional)
Add these settings to your VS Code `settings.json`:
```json
{
    "php.validate.executablePath": "C:\\xampp\\php\\php.exe",
    "php.suggest.basic": false
}
```

### Step 5: Run the Application
1. Make sure XAMPP Apache and MySQL are running
2. Open your web browser
3. Navigate to: `http://localhost/group-chat-app/`
4. Start chatting! 🎉

## 📁 Project Structure
```
group-chat-app/
├── 📄 index.php      # Main application file
├── 🎨 style.css      # Styling and layout
├── ⚡ script.js      # JavaScript functionality
└── ⚙️ config.php     # Database configuration
```

## ✨ Features
- 💬 **Real-time messaging** - Messages update every 3 seconds
- 👤 **Username persistence** - Your name is remembered
- 📱 **Responsive design** - Works on desktop and mobile
- 🎨 **Modern UI** - Beautiful gradient design
- ⌨️ **Keyboard shortcuts** - Press Enter to send messages
- 🔄 **Auto-scroll** - Automatically scrolls to new messages
- 💾 **Message history** - All messages are saved in database

## 🧪 Testing Your Chat App

### Single User Test
1. Open: `http://localhost/group-chat-app/`
2. Enter your username
3. Type a message and click **Send**
4. Message should appear in the chat

### Multi-User Test
1. Open the URL in multiple browser tabs/windows
2. Use different usernames in each tab
3. Send messages from different tabs
4. Verify messages appear in all tabs within 3 seconds

## 🔧 Troubleshooting

### ❌ Common Issues & Solutions

**XAMPP Services Won't Start**
- **Apache Error**: Port 80 might be occupied by Skype/other software
  - Solution: Stop Skype or change Apache port in XAMPP config
- **MySQL Error**: Port 3306 might be occupied
  - Solution: Stop other MySQL instances or change port

**Database Connection Failed**
- ✅ Verify MySQL is running in XAMPP Control Panel
- ✅ Check database name is exactly `chat_app`
- ✅ Ensure table `chats` exists with correct structure

**Page Not Loading (404 Error)**
- ✅ Verify Apache is running
- ✅ Check URL: `http://localhost/group-chat-app/` (not https://)
- ✅ Ensure files are in `C:\xampp\htdocs\group-chat-app\`

**PHP Errors Visible**
- Good! Error reporting is enabled for debugging
- Check error messages for specific issues
- Common fixes:
  - Database connection parameters in `config.php`
  - File permissions (run XAMPP as administrator)

**Messages Not Updating**
- ✅ Check browser console for JavaScript errors (F12)
- ✅ Verify database connection
- ✅ Test with multiple browser tabs

**CSS/JS Not Loading**
- ✅ Verify all files are in the same folder
- ✅ Check file names match exactly (case-sensitive)
- ✅ Hard refresh browser (Ctrl+F5)

### 🔍 Debug Mode
The application includes error reporting. If you see PHP errors:
1. This is normal during development
2. Errors help identify issues
3. Fix issues based on error messages
4. For production, remove error reporting lines from `index.php`

### 📝 Log Files
Check XAMPP log files if needed:
- Apache logs: `C:\xampp\apache\logs\error.log`
- MySQL logs: `C:\xampp\mysql\data\*.err`

## 🎯 Advanced Configuration

### Change Auto-Refresh Rate
Edit `script.js` line with `setInterval(fetchMessages, 3000);`
- Change `3000` to desired milliseconds (3000 = 3 seconds)

### Modify Database Settings
Edit `config.php` to change:
- Database host (default: localhost)
- Username (default: root)
- Password (default: empty)
- Database name (default: chat_app)

### Add More Features
Consider adding:
- User avatars
- Message timestamps
- Private messaging
- User online/offline status
- Message reactions
- File sharing

## 🔐 Security Notes
This is a basic chat application for learning purposes. For production use, consider:
- Input sanitization and validation
- SQL injection prevention (prepared statements)
- XSS protection
- User authentication
- Rate limiting
- HTTPS encryption

## 🆘 Need Help?
1. Check XAMPP Control Panel for service status
2. Verify database exists and has correct table structure
3. Check browser console for JavaScript errors (F12)
4. Ensure all files are in correct location
5. Try accessing `http://localhost/` to test Apache

## 🎉 Success Indicators
✅ XAMPP Control Panel shows Apache and MySQL running (green)  
✅ `http://localhost/phpmyadmin` loads successfully  
✅ Database `chat_app` exists with `chats` table  
✅ `http://localhost/group-chat-app/` loads the chat interface  
✅ Messages can be sent and appear in the chat  
✅ Multiple browser tabs show the same messages  

Your group chat application is now ready for use! Enjoy chatting! 🚀
