// Validate Register Form
document.getElementById("registerForm")?.addEventListener("submit", function(e){
  e.preventDefault();

  let pass = document.getElementById("password").value;
  let confirm = document.getElementById("confirmPassword").value;

  if(pass !== confirm){
    alert("Passwords do not match!");
  } else {
    alert("Registration Successful!");
  }
});

// Validate Login Form
document.getElementById("loginForm")?.addEventListener("submit", function(e){
  e.preventDefault();
  alert("Login Successful!");
});
