const socket = io();
const chatBox = document.getElementById("chat");
const msgInput = document.getElementById("msg");

function addMessage(text, type) {
  const div = document.createElement("div");
  div.classList.add("message", type);
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function sendMessage() {
  const msg = msgInput.value.trim();
  if (!msg) return;
  socket.emit("chat message", msg);
  msgInput.value = "";
}

socket.on("chat message", (msg) => {
  if (msg.startsWith("You:")) {
    addMessage(msg.replace("You: ", ""), "you");
  } else {
    addMessage(msg.replace("Stranger: ", ""), "stranger");
  }
});

msgInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});