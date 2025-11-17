// Meeting simulation (static)
document.getElementById("startBtn").addEventListener("click", () => {
  alert("Starting meeting (Static Demo — no backend)");
});

document.getElementById("joinBtn").addEventListener("click", () => {
  const name = prompt("Enter your name to join meeting:", "Guest");
  if (name) {
    const grid = document.getElementById("videoGrid");
    const div = document.createElement("div");
    div.className = "tile";
    div.innerHTML = `<img src="images/user${Math.floor(Math.random()*4)+1}.jpg"><p>${name}</p>`;
    grid.appendChild(div);
  }
});

// Chat Logic
document.addEventListener("DOMContentLoaded", function() {
  const chatBox = document.getElementById("chatBox");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  if (chatForm) {
      chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const msg = chatInput.value.trim();
        if (!msg) return;
        
        // Use the username from localStorage if available (key remains zoomUser for consistency)
        const username = localStorage.getItem("zoomUser") || "You";
        
        const div = document.createElement("div");
        div.className = "msg";
        div.textContent = username + ": " + msg;
        chatBox.appendChild(div);
        
        // Scroll to the latest message
        chatBox.scrollTop = chatBox.scrollHeight;
        chatInput.value = "";
      });
  }
});