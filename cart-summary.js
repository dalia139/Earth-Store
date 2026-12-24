// Keep the cart panel subtotal in step with the items saved in this browser.
(function () {
  function cartTotal() {
    try {
      var cart = JSON.parse(localStorage.getItem("cart")) || [];
      return cart.reduce(function (sum, item) {
        return sum + Number(item.price || 0) * Number(item.quantity || 1);
      }, 0);
    } catch (e) {
      return 0;
    }
  }

  function paint() {
    var box = document.querySelector(".subtotal");
    if (!box) return;
    var spans = box.querySelectorAll("span");
    if (spans.length < 2) return;
    var value = "$" + cartTotal().toFixed(2);
    var last = spans[spans.length - 1];
    if (last.textContent !== value) last.textContent = value;
  }

  document.addEventListener("DOMContentLoaded", paint);
  new MutationObserver(paint).observe(document.body, { childList: true, subtree: true });
})();
