

document.addEventListener("DOMContentLoaded", function () {

  // ===== حماية الصفحات =====
  let currentUser = null;
  try {
    currentUser = JSON.parse(localStorage.getItem("currentUser"));
  } catch (e) {
    localStorage.removeItem("currentUser");
  }

  if (!currentUser && !/login\.html$/i.test(location.pathname)) {
    window.location.href = "login.html";
    return; 
  }

  // ===== Event Delegation للـ Logout =====
  document.addEventListener("click", function(e) {
    const target = e.target;
    // تحقق لو العنصر هو logoutBtn أو عنده class logoutBtn
    if (target.id === "logoutBtn" || target.classList.contains("logoutBtn")) {
      e.preventDefault();
      localStorage.removeItem("currentUser");  // مسح المستخدم
      window.location.href = "login.html";    // توجيه للـ login
    }
  });

});
 