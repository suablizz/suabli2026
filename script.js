document.getElementById("regForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let error = document.getElementById("error");

  if (!email.includes("@")) {
    error.textContent = "Invalid email format";
  } else {
    error.textContent = "Registration successful!";
    error.style.color = "green";
  }
});