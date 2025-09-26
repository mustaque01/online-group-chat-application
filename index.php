<?php
// Enable error reporting for debugging
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Include database configuration
include 'config.php';

// Handle AJAX requests for sending and fetching messages
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['action'])) {
        if ($_POST['action'] === 'send') {
            // Send message
            $uname = mysqli_real_escape_string($conn, $_POST['uname']);
            $msg = mysqli_real_escape_string($conn, $_POST['msg']);
            
            if (!empty($uname) && !empty($msg)) {
                $sql = "INSERT INTO chats (uname, msg) VALUES ('$uname', '$msg')";
                if (mysqli_query($conn, $sql)) {
                    echo json_encode(['status' => 'success']);
                } else {
                    echo json_encode(['status' => 'error', 'message' => 'Database error']);
                }
            } else {
                echo json_encode(['status' => 'error', 'message' => 'Username and message required']);
            }
            exit;
        } elseif ($_POST['action'] === 'fetch') {
            // Fetch messages
            $sql = "SELECT uname, msg, dt FROM chats ORDER BY dt ASC";
            $result = mysqli_query($conn, $sql);
            $messages = [];
            
            if (mysqli_num_rows($result) > 0) {
                while($row = mysqli_fetch_assoc($result)) {
                    $messages[] = $row;
                }
            }
            
            echo json_encode(['messages' => $messages]);
            exit;
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Group Chat Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="chat-header">
            <h1>🗨️ Group Chat</h1>
            <div class="online-indicator">
                <div class="indicator"></div>
                <span>Online</span>
            </div>
        </div>
        
        <div class="chat-messages" id="chatMessages">
            <!-- Messages will be loaded here -->
        </div>
        
        <div class="chat-input">
            <div class="input-group">
                <input type="text" id="username" placeholder="Your name..." maxlength="50">
                <input type="text" id="message" placeholder="Type your message..." maxlength="500">
                <button id="sendBtn" onclick="sendMessage()">Send</button>
            </div>
        </div>
        
        <div class="chat-footer">
            <p>💡 Tip: Messages refresh automatically every 3 seconds</p>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>