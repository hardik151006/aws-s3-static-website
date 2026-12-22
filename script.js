document.addEventListener("DOMContentLoaded", () => {
  const checkBtn = document.getElementById("checkBtn");
  const statusMsg = document.getElementById("statusMsg");

  if (checkBtn && statusMsg) {
    checkBtn.addEventListener("click", () => {
      const now = new Date().toLocaleTimeString();
      statusMsg.textContent = `JavaScript is working! Verified at ${now}.`;
    });
  }
});
