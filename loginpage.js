import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAGXDc9LQRPEKCfqg5eKshbK59DeZkaGuE",
  authDomain: "sevika-a007d.firebaseapp.com",
  projectId: "sevika-a007d",
  storageBucket: "sevika-a007d.appspot.com",
  messagingSenderId: "4152389277",
  appId: "1:4152389277:web:c690ac220874b734436e74",
  databaseURL: "https://sevika-a007d-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

window.handleLogin = function () {
  const userData = {
    firstName: document.getElementById("firstName").value.trim(),
    lastName: document.getElementById("lastName").value.trim(),
    dob: document.getElementById("dob").value.trim(),
    gender: document.getElementById("gender").value.trim(),
    fatherName: document.getElementById("fatherName").value.trim(),
    contact: document.getElementById("contact").value.trim(),
    email: document.getElementById("email").value.trim(),
    qualification: document.getElementById("qualification").value.trim(),
    category: document.getElementById("category").value.trim(),
    state: document.getElementById("state").value.trim(),
    income: document.getElementById("income").value.trim(),
    occupation: document.getElementById("occupation").value.trim()
  };

  const dialog = document.getElementById("loginMessage");
  const icon = document.getElementById("messageIcon");
  const text = document.getElementById("messageText");

  dialog.classList.remove("error", "success", "show", "hidden");

  const empty = Object.values(userData).some(val => val === "");

  if (empty) {
    icon.textContent = "❌";
    text.textContent = "Please fill in all details";
    dialog.classList.add("error", "show");
    setTimeout(() => dialog.classList.remove("show"), 2000);
    return;
  }

  push(ref(database, "users"), userData)
    .then(() => {
      icon.textContent = "✅";
      text.textContent = "Login Successful";
      dialog.classList.remove("error");
      dialog.classList.add("success", "show");

      setTimeout(() => {
        dialog.classList.remove("show");
        window.location.href = "sevika.html";
      }, 2000);
    })
    .catch((error) => {
      alert("Firebase Error: " + error.message);
    });
};
