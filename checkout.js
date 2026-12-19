function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString();
}

updateClock(); // Run immediately so there is no 1-second delay on load
setInterval(updateClock, 1000); // Update every 1000ms (1 second)
