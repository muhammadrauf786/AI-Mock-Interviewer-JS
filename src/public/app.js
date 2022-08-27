let targetRole = "";
const chatBox = document.getElementById('chat-box');

async function startInterview() {
    targetRole = document.getElementById('roleInput').value;
    if (!targetRole) {
        alert("Please enter a role.");
        return;
    }
    
    document.getElementById('setup-screen').style.display = 'none';
    document.getElementById('chat-screen').style.display = 'block';

    appendMessage('System', 'Starting interview...', 'assistant');
    await sendChat(null, targetRole);
}

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;

    appendMessage('You', msg, 'user');
    input.value = '';

    await sendChat(msg, null);
}

async function sendChat(message, role) {
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message, role })
        });
        const data = await response.json();
        appendMessage('Interviewer', data.reply, 'assistant');
    } catch (err) {
        appendMessage('System', 'Error connecting to server.', 'assistant');
    }
}

function appendMessage(sender, text, className) {
    const div = document.createElement('div');
    div.className = `message ${className}`;
    div.innerText = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function resetInterview() {
    await fetch('/api/reset', { method: 'POST' });
    document.getElementById('chat-box').innerHTML = '';
    document.getElementById('setup-screen').style.display = 'block';
    document.getElementById('chat-screen').style.display = 'none';
    document.getElementById('roleInput').value = '';
}
