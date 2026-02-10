const noBtn = document.getElementById("No");

// Function to move NO button inside the screen
function moveNoButton() {
const rect = noBtn.getBoundingClientRect();
noBtn.style.position = "absolute";
noBtn.style.left = `${rect.left}px`;
noBtn.style.top = `${rect.top}px`

  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;

  // Max values to keep button inside viewport
  const maxX = screenWidth - btnWidth;
  const maxY = screenHeight - btnHeight;

  // Random position inside screen
  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = `${randomX}px`;
  noBtn.style.top  = `${randomY}px`;
}

// Laptop hover
noBtn.addEventListener("mouseenter", moveNoButton);

// Phone tap
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault(); // prevents scrolling
  moveNoButton();
});
