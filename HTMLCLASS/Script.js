function showGreeting() {
  let name = document.getElementById("nameInput").value;
  let age = Number(document.getElementById("ageInput").value);
  let surname = document.getElementById("surnameInput").value;
  let note = document.getElementById("noteInput").value; 
  
  let ageMessage;

  if (age >= 20) {
    ageMessage = "you are now an adult at";
  } else if (age >= 13) {
    ageMessage = "you are now a teenager at";
  } else if (age >= 6) {
    ageMessage = "you are still a young fellow at";
  } else {
    ageMessage = "you are still a kid at";
  }

  let message = `Hello, ${surname} ${name}!\n${ageMessage} ${age}.\nComment: ${note}`;

  // 1. Save the message to localStorage so the next page can read it
  localStorage.setItem("greetingMessage", message);

  // 2. Navigate to the second page
  window.location.href = "result.html"; 
}

function resetForm() {
  document.getElementById("surnameInput").value = "";
  document.getElementById("nameInput").value = "";
  document.getElementById("ageInput").value = "";
  document.getElementById("noteInput").value = "";
}
