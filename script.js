
function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // AM or PM
    const ampm = hours >= 12 ? "PM" : "AM";

    // Convert into 12-hour format
    hours = hours % 12 || 12;

    // Add zero before single digits
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    // Display time
    document.getElementById("time").textContent =
        `${hours}:${minutes}:${seconds}`;

    document.getElementById("ampm").textContent = ampm;

    // Display date
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", options);
}

// Run clock
updateClock();

// Update every second
setInterval(updateClock, 1000);
