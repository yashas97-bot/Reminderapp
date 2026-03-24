const SUPABASE_URL = "https://vqseyulzarcftxocvcih.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZxc2V5dWx6YXJjZnR4b2N2Y2loIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyODA1ODgsImV4cCI6MjA4OTg1NjU4OH0.a41tbi-ka2Z6A5krmsFAbbrtkUFxvMYh4E0zUAHU0Xk"; // keep your key here

const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// 🔁 Get elements safely
const loginBox = document.getElementById("loginBox");
const signupBox = document.getElementById("signupBox");
const forgotBox = document.getElementById("forgotBox");

// 🔁 Switch UI
function showSignup() {
  loginBox.classList.add("hidden");
  signupBox.classList.remove("hidden");
}

function showLogin() {
  signupBox.classList.add("hidden");
  forgotBox.classList.add("hidden");
  loginBox.classList.remove("hidden");
}

function showForgot() {
  loginBox.classList.add("hidden");
  forgotBox.classList.remove("hidden");
}

// 🔐 Signup
async function signup() {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  const { error } = await client.auth.signUp({
    email,
    password
  });

  if (error) alert(error.message);
  else alert("Signup successful! Check email.");
}

// 🔑 Login
async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const { error } = await client.auth.signInWithPassword({
    email,
    password
  });

  if (error) alert(error.message);
  else {
    alert("Login successful!");
    window.location.href = "dashboard.html"; // ✅ redirect added
  }
}

// 📩 Forgot Password
async function resetPassword() {
  const email = document.getElementById("forgotEmail").value;

  const { error } = await client.auth.resetPasswordForEmail(email);

  if (error) alert(error.message);
  else alert("Reset link sent to email!");
}