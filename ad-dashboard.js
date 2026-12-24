//  داتا المنتجات اللي هناخدها من اليوزر هنخزنها في االفاريبل ده
let products = [];
let editIndex = null;

// هنا بقوله لما الصفحة تشتغل احفظ الداتا في اللوكال استورج
window.addEventListener('DOMContentLoaded', () => {
  const stored = localStorage.getItem("products");
  if (stored) {
    products = JSON.parse(stored);
    renderAll();
  } else {
    fetch("dashboard.json")
      .then(res => res.json())
      .then(data => {
        products = data;
        localStorage.setItem("products", JSON.stringify(products));
        renderAll();
      })
      .catch(err => console.error("Error loading JSON file:", err));
  }
});

// فنكشن عشان تعيد عرض الجدول والكروت بنفس الوقت
function renderAll() {
  renderTableProducts(products);
  renderProducts(products);
   renderHome(products)
}

// فنكشن عرض الجدول
function renderTableProducts(list) {
  const tableBody = document.getElementById("productList1");
  if (!tableBody) return console.error("Element #productList1 not found!");
  tableBody.innerHTML = "";
  list.forEach((p, idx) => {
    tableBody.innerHTML += `
      <tr>
        <td><img src="${p.image}" width="50px" hight="50px"/></td>
        <td>${p.id}</td>
        <td>${(p.name || p.title)}</td>
        <td>${p.category}</td>
        <td>$${p.price}</td>
        <td>
          <button class="edit-btn" onclick="editProduct(${idx})">Edit</button>
          <button class="delete-btn" onclick="deleteProduct(${idx})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// فنكشن عرضاالكروت 
function renderProducts(list) {
  const cardsContainer = document.getElementById("productList2");
  if (!cardsContainer) return console.error("Element #productList2 not found!");
  cardsContainer.innerHTML = "";
  list.forEach(p => {
    cardsContainer.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${(p.name || p.title)}" />
        <p class="category"> ID: ${p.id}</p>
        <h3 class="name">${(p.name || p.title)}</h3>
        <p class="price">$${p.price}</p>
        <p class="desc">${p.description}</p>
        <button class="addTocart-btn">Add to Cart</button>
      </div>
    `;
  });
}
function renderHome(list) {
  const cardsContainer = document.getElementById("cards");
  if (!cardsContainer) return console.error("Element #cards not found!");

  cardsContainer.innerHTML = "";

  // علشان اطبع تلت كروت بس
  const limitedList = list.slice(0, 3);

  limitedList.forEach(p => {
    cardsContainer.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${(p.name || p.title)}" />
        <p class="category"> ID: ${p.id}</p>
        <h3 class="name">${(p.name || p.title)}</h3>
        <p class="price">$${p.price}</p>
        <p class="desc">${p.description}</p>
        <button class="addTocart-btn">Add to Cart</button>
      </div>
    `;
  });
}


// إضافة أو تعديل منتج
function addProduct() {
  const name = document.getElementById("productName").value.trim();
  const id = document.getElementById("product_id").value.trim();
  const category = document.getElementById("categorytName").value.trim();
  const price = document.getElementById("productPrice").value.trim();
  const desc = document.getElementById("productDescription").value.trim();
  const imgInput = document.getElementById("productImage");

  // لو في حاجة ناقصة
  if (!name || !id || !category || !price || !desc || imgInput.files.length === 0) {
    return alert("Please fill in all fields.");
  }

  // نقرأ الصورة
  const reader = new FileReader();
  reader.onload = () => {
    const prod = { id, name, category, price, description: desc, image: reader.result };
    if (editIndex !== null) {
      // تعديل
      products[editIndex] = prod;
      editIndex = null;
    } else {
      // إضافة جديدة
      products.push(prod);
    }
    localStorage.setItem("products", JSON.stringify(products));
    renderAll();
    clearForm();
  };
  reader.readAsDataURL(imgInput.files[0]);
}

// تعديل منتج
function editProduct(idx) {
  const p = products[idx];
  document.getElementById("productName").value = (p.name || p.title);
  document.getElementById("product_id").value = p.id;
  document.getElementById("categorytName").value = p.category;
  document.getElementById("productPrice").value = p.price;
  document.getElementById("productDescription").value = p.description;
  editIndex = idx;
  alert("Image won't be shown again. Please choose a new one before saving.");
}

// حذف منتج
function deleteProduct(idx) {
  if (confirm("Are you sure you want to delete this product?")) {
    products.splice(idx, 1);
    localStorage.setItem("products", JSON.stringify(products));
    renderAll();
  }
}

// ننضف الفورم بعد الإضافة أو التعديل
function clearForm() {
  ["productName","product_id","categorytName","productPrice","productDescription","productImage"]
    .forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
  editIndex = null;
}

// بحث عن منتج
function searchProduct() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = products.filter(p => (p.name || p.title).toLowerCase().includes(q));
  renderTableProducts(filtered);
  renderProducts(filtered);
}



