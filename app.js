const sendBtn = document.getElementById("send");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  const div = document.createElement("div");
  div.className = "message sent";
  div.textContent = text;

  messages.appendChild(div);
  input.value = "";

  messages.scrollTop = messages.scrollHeight;
}
