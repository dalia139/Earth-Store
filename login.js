
let form = document.getElementById('loginForm');
let emailInput = document.getElementById('email');
let passwordInput = document.getElementById('password');
let roleInput = document.getElementById('role');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  let email = emailInput.value.trim();
  let password = passwordInput.value.trim();
  let role = roleInput.value;

  // localStorage هنجيب اليوزرمن
  let users = JSON.parse(localStorage.getItem('users')) || [];

  // البحث عن مستخدم مطابق
  let matchedUser = users.find(
    user => user.email === email && user.password === password && user.role === role
  );

  if (matchedUser) {
    alert('Login successful!');
    localStorage.setItem("currentUser",JSON.stringify(matchedUser));
    
    
    // تحويل حسب الدور
    if (role === 'admin') {
      window.location.href = 'ad-dashboard.html'; 
    } else {
      window.location.href = 'home.html';
    }

  } else {
    alert('Invalid email, password, or role. Please try again.');
  }
});

// Demo entry: no account needed to look around the store.
let guestBtn = document.getElementById('guestBtn');
if (guestBtn) {
  guestBtn.addEventListener('click', function () {
    localStorage.setItem('currentUser', JSON.stringify({ name: 'Guest', email: 'guest@demo.local', role: 'customer', guest: true }));
    window.location.href = 'home.html';
  });
}
