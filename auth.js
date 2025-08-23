
document.addEventListener("DOMContentLoaded", function () {
  let logoutBtn = document.getElementById("logoutBtn");

  // تحقق من حالة تسجيل الدخول
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    // لو مفيش مستخدم → رجعه للـ login
    window.location.href = "login.html";
    return; // وقف الكود هنا
  }

  // لو المستخدم موجود → فعل زرار الـ Logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
      e.preventDefault(); // يمنع الانتقال لـ #
      localStorage.removeItem("currentUser"); // يمسح المستخدم
      window.location.href = "login.html";    // يرجع للـ login
    });
  }
});



