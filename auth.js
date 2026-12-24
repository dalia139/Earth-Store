

document.addEventListener("DOMContentLoaded", function () {

  // ===== حماية الصفحات =====
  let currentUser = null;
  try {
    currentUser = JSON.parse(localStorage.getItem("currentUser"));
  } catch (e) {
    localStorage.removeItem("currentUser");
  }

  // Demo mode: a visitor browses as a guest instead of being sent to the login page.
  if (!currentUser) {
    if (/login\.html$/i.test(location.pathname)) return;
    currentUser = { name: "Guest", email: "guest@demo.local", role: "customer", guest: true };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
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
 