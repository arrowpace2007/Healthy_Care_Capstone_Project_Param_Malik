const bookBtn = document.getElementById("bookBtn");
const dateInput = document.getElementById("dateInput");
const doctorInput = document.getElementById("doctorInput");
const bookingMessage = document.getElementById("bookingMessage");
bookBtn.addEventListener("click", function() {
    const date = dateInput.value;
    const doctor = doctorInput.value;
    if (date !== "") {
        bookingMessage.innerText = "Success! Appointment booked for " + date + " with " + doctor + ".";
        bookBtn.style.backgroundColor = "#464940";
        bookBtn.innerText = "Booked!";
    } else {
        alert("Please select a valid date for your appointment.");
    }
});