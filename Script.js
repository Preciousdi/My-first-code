function showGreeting() {
  // Step 1: Get input values
  let name = document.getElementById("nameInput").value;
  let age = Number(document.getElementById("ageInput").value);

  // Step 2: Decide the message
  let message;
  if (age >= 18) {
    message = `Hello, ${name}! You are an adult.`;
  } else {
    message = `Hello, ${name}! You are a teenager at this stage ${age}.`;
  }  if (age >= 13) {
    
  } else {
    message = `Hello, ${name}! You are still a kid ${age}`

  }

  // Step 3: Show the result
  document.getElementById("output").innerText = message;
}
