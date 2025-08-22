document.getElementById("logoutBtn").addEventListener("click", function() {
  localStorage.removeItem("currentUser"); 
  window.location.href = "login.html";   // يرجعه للـ Login
});


let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
  // مفيش حد عامل login → رجعه للـ login
  window.location.href = "login.html";
}
