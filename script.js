const submitBtn = document.getElementById("submitBtn");
const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");
submitBtn.addEventListener("click", function() {
    const userName = nameInput.value;
    const userMessage = messageInput.value;
    if (userName !== "") {
        alert("Thank you, " + userName + "! We have received your message.");
        submitBtn.innerText = "Message Sent!";
        submitBtn.style.backgroundColor = "#464940";
        submitBtn.style.color = "#ffffff";
        nameInput.value = "";
        messageInput.value = "";  
    } else {
        alert("Please enter your full name first.");
    }
});