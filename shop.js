(function() {
  const productList = document.getElementById("productList2");
  const products = JSON.parse(localStorage.getItem("products")) || [];

  function displayProducts() {
    if (!productList) return;
    productList.innerHTML = "";

    products.forEach(p => {
      const div = document.createElement("div");
      div.classList.add("product-card");
      div.innerHTML = `
        <img src="${p.image}" alt="${p.name}" />
        <p class="category">ID: ${p.id}</p>
        <h3 class="name">${p.name}</h3>
        <p class="price">$${p.price}</p>
        <p class="desc">${p.description}</p>
        <button class="addTocart-btn">Add to Cart</button>
      `;
      productList.appendChild(div);

      div.querySelector(".addTocart-btn").addEventListener("click", () => {
        addToCart(p.id, p.name, p.price, p.image);
      });
    });
  }

  function addToCart(id, name, price, img) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existing = cart.find(item => item.id === id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ id, name, price, img, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    // alert(`${name} تم إضافته إلى السلة 🛒`);


    window.location.href="cart.html"
  }

  window.addEventListener("DOMContentLoaded", displayProducts);
})();
