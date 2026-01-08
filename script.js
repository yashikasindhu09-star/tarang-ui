const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

// 🔗 LIVE BACKEND URL (DO NOT CHANGE)
const API_URL = "https://tarang-ai-docker.onrender.com/chat";

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = "message " + sender;
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  userInput.value = "";

  addMessage("Typing...", "bot");

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message })
  })
    .then(res => res.json())
    .then(data => {
      chatBox.removeChild(chatBox.lastChild);
      addMessage(data.reply, "bot");
    })
    .catch(() => {
      chatBox.removeChild(chatBox.lastChild);
      addMessage("Something went wrong. Please try again.", "bot");
    });
}

function handleKeyPress(e) {
  if (e.key === "Enter") {
    sendMessage();
  }
}
