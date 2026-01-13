const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function addMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    messageDiv.textContent = message;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return 'Hello! How can I help you today?';
    } else if (lowerMessage.includes('how are you') || lowerMessage.includes('how do you do')) {
        return 'I\'m doing great, thanks for asking! How about you?';
    } else if (lowerMessage.includes('what is your name') || lowerMessage.includes('who are you')) {
        return 'I\'m a simple chatbot created to chat with you. What\'s your name?';
    } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('see you')) {
        return 'Goodbye! It was nice talking to you.';
    } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
        return 'You\'re welcome! Anything else?';
    } else if (lowerMessage.includes('weather') || lowerMessage.includes('temperature')) {
        return 'I\'m not connected to the internet, so I can\'t check the weather. What\'s it like where you are?';
    } else if (lowerMessage.includes('time') || lowerMessage.includes('date')) {
        return 'I don\'t have access to the current time, but it\'s always a good time to chat!';
    } else if (lowerMessage.includes('joke') || lowerMessage.includes('funny')) {
        const jokes = [
            'Why don\'t scientists trust atoms? Because they make up everything!',
            'What do you call fake spaghetti? An impasta!',
            'Why did the scarecrow win an award? Because he was outstanding in his field!'
        ];
        return jokes[Math.floor(Math.random() * jokes.length)];
    } else if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
        return 'I can chat about various topics, tell jokes, and answer simple questions. Try asking me something!';
    } else if (lowerMessage.includes('who made you') || lowerMessage.includes('who created you') || lowerMessage.includes('who built you')) {
        return 'I was created by xAI, the company that built Grok. Pretty cool, right?';
    } else if (lowerMessage.includes('minecraft') || lowerMessage.includes('create minecraft')) {
        return 'Here\'s a simple 2D Minecraft clone with HTML, CSS, JS, and README. Save these as separate files:\n\n**index.html**\n```html\n<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>Simple Minecraft</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <canvas id="game" width="400" height="400"></canvas>\n  <script src="script.js"></script>\n</body>\n</html>\n```\n\n**style.css**\n```css\nbody { display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: #87ceeb; }\ncanvas { border: 2px solid #333; }\n```\n\n**script.js**\n```javascript\nconst canvas = document.getElementById(\'game\');\nconst ctx = canvas.getContext(\'2d\');\nlet blocks = [];\n\ncanvas.addEventListener(\'click\', (e) => {\n  const x = Math.floor(e.offsetX / 20) * 20;\n  const y = Math.floor(e.offsetY / 20) * 20;\n  blocks.push({x, y});\n  draw();\n});\n\nfunction draw() {\n  ctx.clearRect(0, 0, 400, 400);\n  blocks.forEach(b => {\n    ctx.fillStyle = \'brown\';\n    ctx.fillRect(b.x, b.y, 20, 20);\n  });\n}\n```\n\n**README.md**\n```markdown\n# Simple Minecraft Clone\n\nA basic 2D block-placing game.\n\n## How to Play\n- Click on the canvas to place blocks.\n```\n\nCopy these into files and open index.html!';
    } else if (lowerMessage.includes('no') || lowerMessage.includes('nope')) {
        return 'Okay, no problem. Let me know if you change your mind.';
    } else {
        // Fallback responses
        const fallbacks = [
            'That\'s interesting! Tell me more.',
            'I\'m not sure I understand, but I\'m here to chat.',
            'Can you rephrase that? I want to help.',
            'Hmm, let\'s talk about something else. What\'s on your mind?'
        ];
        return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }
}

function sendMessage() {
    const message = userInput.value.trim();
    if (message) {
        addMessage(message, 'user');
        userInput.value = '';
        setTimeout(() => {
            const response = getBotResponse(message);
            addMessage(response, 'bot');
        }, 500);
    }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});