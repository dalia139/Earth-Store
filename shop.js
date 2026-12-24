
(function () {
  const productList = document.getElementById("productList2");
  const categoryLinks = document.querySelectorAll(".catrgories a");
  const searchInput = document.querySelector(".search-box input");

  let products = JSON.parse(localStorage.getItem("products")) || [];

  function displayProducts(filteredProducts) {
    if (!productList) return;
    productList.innerHTML = "";
 
    if (filteredProducts.length === 0) {
      productList.innerHTML = "<p style='grid-column:1/-1;text-align:center'>No products found.</p>";
      return;
    }

    filteredProducts.forEach((p) => {
      const div = document.createElement("div");
      div.classList.add("product-card");
      div.innerHTML = `
        <img src="${p.image}" alt="${(p.name || p.title)}" />
        <p class="category">${p.category || "Uncategorized"}</p>
        <h3 class="name">${(p.name || p.title)}</h3>
        <p class="price">$${p.price}</p>
        <p class="desc">${p.description}</p>
        <button class="addTocart-btn">Add to Cart</button>
      `;
      productList.appendChild(div);

      div.querySelector(".addTocart-btn").addEventListener("click", () => {
        addToCart(p.id, (p.name || p.title), p.price, p.image);
      });
    });
  }

  function addToCart(id, name, price, img) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existing = cart.find(item => item.id === id);
    if (existing) existing.quantity += 1;
    else cart.push({ id, name, price, img, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.href = "Cart.html";
  }

  // --------- Filter by category ---------
  categoryLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      let categoryName = link.textContent.split(" ")[0]; // ياخد أول كلمة من النص
      let filtered = products.filter(p => p.category === categoryName);
      displayProducts(filtered);
    });
  });




if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.trim().toLowerCase();
      const filtered = products.filter(p => (p.name || p.title).toLowerCase().includes(query));
      displayProducts(filtered);
    });
  }



  // --------- Initial display ---------
  window.addEventListener("DOMContentLoaded", () => displayProducts(products));
})();

 