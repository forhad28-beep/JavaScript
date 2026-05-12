const countElement = document.getElementById("count");

const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;

// Increase
increaseBtn.addEventListener("click", () => {
  count++;
  updateCount();
});

// Decrease
decreaseBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    updateCount();
  }
});

// Reset
resetBtn.addEventListener("click", () => {
  count = 0;
  updateCount();
});

// Update UI
function updateCount() {
  countElement.textContent = count;

  // Disable decrease button when count = 0
  if (count === 0) {
    decreaseBtn.disabled = true;
  } else {
    decreaseBtn.disabled = false;
  }

  // Color change
  if (count > 0) {
    countElement.style.color = "green";
  } else {
    countElement.style.color = "#222";
  }
}

// Initial call
updateCount();