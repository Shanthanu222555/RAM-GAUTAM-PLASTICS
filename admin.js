const ADMIN_EMAIL = "shanthanu.gatum.2000@gmail.com";
const SITE_KEY = "rkSiteData";
const ADMIN_KEY = "rkIsAdmin";

function getSiteData() {
  try {
    const stored = localStorage.getItem(SITE_KEY);
    return stored ? JSON.parse(stored) : getDefaultData();
  } catch (err) {
    console.error("Storage read error:", err);
    return getDefaultData();
  }
}

function saveSiteData(data) {
  try {
    localStorage.setItem(SITE_KEY, JSON.stringify(data));
    broadcastChanges();
  } catch (err) {
    console.error("Storage save error:", err);
    showStatus("Error saving changes", "error");
  }
}

function getDefaultData() {
  return {
    brandName: "R.k Plastic",
    heroSubtitle: "best acrylic handycrafts",
    heroCaption: "Like Boxes, Shieds, Domation Boxes, etc",
    heroBottomText: "on demand and costum sizes are avaliable",
    aboutText: "[26 year of experience in manufacturing of acrylic handycrafts]\n\n[full time, every season, local to national expended service]\n\n[best quality and high quantity manufacturing]\n\n[minimum 01 ro maximum 500 strike of one time manufacturing]\n\n[full conectivity and supply chai to door services are avaliable 'when charges payed']",
    contactText: "Phone: +91 12345 67890\nEmail: shanthanu.gatum.2000@gmail.com\n\nContact us for custom orders and bulk inquiries.",
    fontFamily: "Arial, sans-serif",
    heroFontSize: 56,
    bodyFontSize: 16,
    textColor: "#e8e8e8",
    backgroundImage: "",
    products: [
      { id: 1, title: "PRODUCT 1", description: "Premium acrylic display boxes for awards and decor.", price: "499", image: "https://via.placeholder.com/500x320?text=Product+1", images: ["https://via.placeholder.com/600x400?text=Product+1+View+1", "https://via.placeholder.com/600x400?text=Product+1+View+2"] },
      { id: 2, title: "PRODUCT 2", description: "Custom acrylic shields for home or office.", price: "799", image: "https://via.placeholder.com/500x320?text=Product+2", images: ["https://via.placeholder.com/600x400?text=Product+2+View+1", "https://via.placeholder.com/600x400?text=Product+2+View+2"] },
      { id: 3, title: "PRODUCT 3", description: "Stylish donation boxes for events.", price: "399", image: "https://via.placeholder.com/500x320?text=Product+3", images: ["https://via.placeholder.com/600x400?text=Product+3+View+1"] },
      { id: 4, title: "PRODUCT 4", description: "Personalized acrylic items.", price: "599", image: "https://via.placeholder.com/500x320?text=Product+4", images: ["https://via.placeholder.com/600x400?text=Product+4+View+1"] },
      { id: 5, title: "PRODUCT 5", description: "Bulk order special pricing available.", price: "699", image: "https://via.placeholder.com/500x320?text=Product+5", images: ["https://via.placeholder.com/600x400?text=Product+5+View+1"] },
      { id: 6, title: "PRODUCT 6", description: "Custom design and manufacturing.", price: "899", image: "https://via.placeholder.com/500x320?text=Product+6", images: ["https://via.placeholder.com/600x400?text=Product+6+View+1"] }
    ]
  };
}

function isAdmin() {
  return localStorage.getItem(ADMIN_KEY) === "true";
}

function setAdmin(flag) {
  localStorage.setItem(ADMIN_KEY, flag ? "true" : "false");
}

function showStatus(message, type = "success") {
  const el = document.getElementById("adminMessage");
  if (!el) return;
  el.textContent = message;
  el.className = "form-message";
  if (type === "error") {
    el.classList.add("error");
  }
  el.style.display = "block";
  setTimeout(() => {
    el.style.opacity = "1";
  }, 10);
  setTimeout(() => {
    el.style.opacity = "0.7";
  }, 3000);
}

function updatePreview() {
  const data = getSiteData();
  const previewBrand = document.getElementById("previewBrandName");
  const previewSubtitle = document.getElementById("previewSubtitle");
  const previewCaption = document.getElementById("previewCaption");
  const previewBottom = document.getElementById("previewBottomText");
  
  if (previewBrand) previewBrand.textContent = data.brandName;
  if (previewSubtitle) previewSubtitle.textContent = data.heroSubtitle;
  if (previewCaption) previewCaption.textContent = data.heroCaption;
  if (previewBottom) previewBottom.textContent = data.heroBottomText;
}

function broadcastChanges() {
  window.dispatchEvent(new StorageEvent("storage", {
    key: SITE_KEY,
    newValue: JSON.stringify(getSiteData()),
    oldValue: null,
    storageArea: localStorage
  }));
  updatePreview();
}

function renderProductEditor(products) {
  const container = document.getElementById("productsEditor");
  if (!container) return;
  container.innerHTML = "";
  
  products.forEach((product, index) => {
    const images = product.images || [product.image] || [];
    const row = document.createElement("div");
    row.className = "product-row";
    row.innerHTML = `
      <label>Product ${index + 1} Title:
        <input type="text" data-index="${index}" data-field="title" value="${product.title || ''}" />
      </label>
      <label>Description:
        <textarea data-index="${index}" data-field="description" rows="3">${product.description || ''}</textarea>
      </label>
      <label>Price (₹):
        <input type="text" data-index="${index}" data-field="price" value="${product.price || ''}" />
      </label>
      <label>Thumbnail Image URL (for gallery):
        <input type="text" data-index="${index}" data-field="image" value="${product.image || ''}" />
      </label>
      <label>Product Gallery Images (one URL per line):
        <textarea data-index="${index}" data-field="images" rows="4" placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg">${images.join('\n')}</textarea>
      </label>
      <div class="product-actions">
        <button type="button" class="admin-button remove-product" data-index="${index}">🗑️ Remove Product</button>
      </div>
    `;
    container.appendChild(row);
  });

  document.querySelectorAll("input[data-field], textarea[data-field]").forEach(input => {
    input.addEventListener("change", updateProduct);
    input.addEventListener("input", updateProduct);
  });

  document.querySelectorAll(".remove-product").forEach(button => {
    button.addEventListener("click", removeProduct);
  });
}

function updateProduct(event) {
  const idx = Number(event.target.dataset.index);
  const field = event.target.dataset.field;
  const data = getSiteData();
  if (data.products[idx]) {
    if (field === "images") {
      // Split by newline and filter empty lines
      data.products[idx].images = event.target.value.split('\n').map(url => url.trim()).filter(url => url.length > 0);
    } else {
      data.products[idx][field] = event.target.value;
    }
    saveSiteData(data);
    showStatus(`Product ${idx + 1} updated ✓`);
  }
}

function removeProduct(event) {
  const idx = Number(event.target.dataset.index);
  const data = getSiteData();
  if (data.products[idx]) {
    data.products.splice(idx, 1);
    saveSiteData(data);
    renderProductEditor(data.products);
    showStatus(`Product removed ✓`);
  }
}

function loadAdminData() {
  const data = getSiteData();
  const fields = {
    brandName: data.brandName,
    heroSubtitle: data.heroSubtitle,
    heroCaption: data.heroCaption,
    heroBottom: data.heroBottomText,
    aboutText: data.aboutText,
    contactText: data.contactText,
    fontFamily: data.fontFamily,
    heroFontSize: data.heroFontSize,
    bodyFontSize: data.bodyFontSize,
    textColor: data.textColor
  };

  Object.entries(fields).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el) {
      el.value = value;
    }
  });

  renderProductEditor(data.products);
  updatePreview();
}

function bindAdminInputs() {
  const fieldMap = {
    brandName: "brandName",
    heroSubtitle: "heroSubtitle",
    heroCaption: "heroCaption",
    heroBottom: "heroBottomText",
    aboutText: "aboutText",
    contactText: "contactText",
    fontFamily: "fontFamily",
    heroFontSize: "heroFontSize",
    bodyFontSize: "bodyFontSize",
    textColor: "textColor"
  };

  Object.entries(fieldMap).forEach(([id, key]) => {
    const input = document.getElementById(id);
    if (!input) return;

    input.addEventListener("input", event => {
      const data = getSiteData();
      let value = event.target.value;
      if (key === "heroFontSize" || key === "bodyFontSize") {
        value = Number(value) || 16;
      }
      data[key] = value;
      saveSiteData(data);
      showStatus("Saving changes...");
    });

    input.addEventListener("change", event => {
      showStatus("Changes saved ✓");
    });
  });
}

function bindBackgroundUpload() {
  const upload = document.getElementById("bgUpload");
  if (!upload) return;

  upload.addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;

    showStatus("Uploading image...");
    const reader = new FileReader();
    reader.onload = () => {
      const data = getSiteData();
      data.backgroundImage = reader.result;
      saveSiteData(data);
      showStatus("Background image saved ✓");
    };
    reader.onerror = () => {
      showStatus("Error reading image", "error");
    };
    reader.readAsDataURL(file);
  });
}

function addProduct() {
  const data = getSiteData();
  const newNum = data.products.length + 1;
  data.products.push({
    id: data.products.length + 1,
    title: `PRODUCT ${newNum}`,
    description: "Add product description here.",
    price: "0",
    image: "https://via.placeholder.com/500x320?text=New+Product",
    images: ["https://via.placeholder.com/600x400?text=New+Product+View+1"]
  });
  saveSiteData(data);
  renderProductEditor(data.products);
  showStatus(`Product ${newNum} added ✓`);
}

function handleLogout() {
  setAdmin(false);
  localStorage.removeItem(ADMIN_KEY);
  window.location.href = "signin.html";
}

function ensureAdminPanel() {
  if (!isAdmin()) {
    const shell = document.querySelector(".page-shell");
    if (shell) {
      shell.innerHTML = `
        <section class="page-header">admin panel</section>
        <section class="content-box admin-editor">
          <div class="form-message error" style="display:block;">
            Access denied. Please sign in with the admin email.
            <br><br>
            <a href="signin.html" class="admin-button">Go to Sign In</a>
          </div>
        </section>
      `;
    }
    return false;
  }
  return true;
}

window.addEventListener("DOMContentLoaded", () => {
  if (!ensureAdminPanel()) return;

  loadAdminData();
  bindAdminInputs();
  bindBackgroundUpload();

  const addBtn = document.getElementById("addProduct");
  if (addBtn) addBtn.addEventListener("click", addProduct);

  const saveBtn = document.getElementById("saveChanges");
  if (saveBtn) {
    saveBtn.addEventListener("click", event => {
      event.preventDefault();
      showStatus("All changes are already saved instantly! ✓");
    });
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);

  showStatus("Admin panel loaded. All changes save instantly!");
});

window.addEventListener("storage", event => {
  if (event.key === ADMIN_KEY) {
    if (!isAdmin()) {
      window.location.href = "signin.html";
    }
  }
});
