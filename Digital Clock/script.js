const clock = document.getElementById("clock");
const dateElement = document.getElementById("date");

function updateClock() {

  const now = new Date();

  // Time
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

    // AM / PM
  let ampm = hours >= 12 ? "PM" : "AM";

  // Convert 24h to 12h
  hours = hours % 12;

  // If hour becomes 0, make it 12
  hours = hours ? hours : 12;

  // Add leading zero
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

// Show time
//   clock.textContent = `${hours}:${minutes}:${seconds}`;
    clock.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;

  // Date
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  };

  const currentDate = now.toLocaleDateString("en-US", options);

  dateElement.textContent = currentDate;
}

// Run immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);