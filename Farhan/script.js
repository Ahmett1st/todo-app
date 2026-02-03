// ===== REGISTER =====
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!username || !email || !password || !confirmPassword) {
      message.textContent = "Fadlan dhammaan meelaha buuxi";
      message.style.color = "red";
      return;
    }

    if (password.length < 6) {
      message.textContent = "Password ugu yaraan 6 xaraf";
      message.style.color = "red";
      return;
    }

    if (password !== confirmPassword) {
      message.textContent = "Password-yadu isma laha";
      message.style.color = "red";
      return;
    }

    const user = { username, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    message.textContent = "Registration waa lagu guuleystay";
    message.style.color = "green";
    form.reset();
  });
}

// ===== LOGIN =====
function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  const error = document.getElementById("loginError");

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (!savedUser) {
    error.textContent = "User lama helin";
    error.style.color = "red";
    return;
  }

  if (username === savedUser.username && password === savedUser.password) {
    window.location.href = "todo.html";
  } else {
    error.textContent = "Login waa qalad";
    error.style.color = "red";
  }
}

// ===== CHECK LOGIN =====
function checkLogin() {
  const user = localStorage.getItem("user");
  if (!user) {
    window.location.href = "login.html";
  }
}

// ===== TODO APP =====
function addTask() {
  const input = document.getElementById("taskInput");
  const list = document.getElementById("taskList");

  if (input.value === "") return;

  const li = document.createElement("li");
  li.textContent = input.value;
  list.appendChild(li);

  input.value = "";
}