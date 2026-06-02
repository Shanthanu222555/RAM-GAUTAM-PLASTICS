const RK_STORAGE_KEY = "rkSiteData";
const CONTACT_EMAIL = "shanthanu.gatum.2000@gmail.com";
const WHATSAPP_NUMBER = "919214600804";
const DEFAULT_SITE_DATA = {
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

function getSiteData() {
  try {
    const saved = localStorage.getItem(RK_STORAGE_KEY);
    if (!saved) return { ...DEFAULT_SITE_DATA };
    return { ...DEFAULT_SITE_DATA, ...JSON.parse(saved) };
  } catch (error) {
    return { ...DEFAULT_SITE_DATA };
  }
}

function saveSiteData(data) {
  localStorage.setItem(RK_STORAGE_KEY, JSON.stringify(data));
}

function applySiteData(data) {
  // Apply root styles
  document.documentElement.style.fontFamily = data.fontFamily;
  document.documentElement.style.setProperty("--text-light", data.textColor);
  document.body.style.backgroundImage = data.backgroundImage ? `url(${data.backgroundImage})` : "none";
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";

  // Update hero content
  const brand = document.querySelector(".brand-name");
  const subtitle = document.querySelector(".hero-subtitle");
  const caption = document.querySelector(".hero-caption");
  const bottom = document.querySelector(".hero-bottom-text");

  if (brand) {
    brand.textContent = data.brandName;
    brand.style.fontSize = data.heroFontSize + "px";
    brand.style.fontStyle = "italic";
  }

  if (subtitle) {
    subtitle.textContent = data.heroSubtitle;
    subtitle.style.fontFamily = data.fontFamily;
    subtitle.style.color = data.textColor;
  }

  if (caption) {
    caption.textContent = data.heroCaption;
    caption.style.fontFamily = data.fontFamily;
    caption.style.color = data.textColor;
  }

  if (bottom) {
    bottom.textContent = data.heroBottomText;
    bottom.style.fontFamily = data.fontFamily;
    bottom.style.color = data.textColor;
  }

  // Update page content
  const aboutContainer = document.getElementById("aboutContent");
  if (aboutContainer) {
    aboutContainer.textContent = data.aboutText;
    aboutContainer.style.whiteSpace = "pre-wrap";
    aboutContainer.style.fontFamily = data.fontFamily;
    aboutContainer.style.color = data.textColor;
  }

  const contactContainer = document.getElementById("contactContent");
  if (contactContainer) {
    contactContainer.textContent = data.contactText;
    contactContainer.style.whiteSpace = "pre-wrap";
    contactContainer.style.fontFamily = data.fontFamily;
    contactContainer.style.color = data.textColor;
  }

  // Render products
  renderProducts(data.products);
}

function renderProducts(products) {
  const container = document.getElementById("productsContainer");
  if (!container) return;

  container.innerHTML = "";

  if (!products || products.length === 0) {
    container.innerHTML = "<p>No products available yet. Edit products from the admin panel.</p>";
    return;
  }

  const grid = document.createElement("div");
  grid.className = "products-grid";

  products.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product-tile";
    card.style.cursor = "pointer";
    card.innerHTML = `
      <img src="${product.image || 'https://via.placeholder.com/500x320?text=No+Image'}" alt="${product.title}" loading="lazy" />
      <div class="product-info">
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <p><strong>₹${product.price}</strong></p>
      </div>
    `;
    card.addEventListener("click", () => {
      openProductDetail(product, index);
    });
    grid.appendChild(card);
  });

  container.appendChild(grid);
}

function openProductDetail(product, index) {
  const modal = document.createElement("div");
  modal.className = "product-detail-modal";
  modal.innerHTML = `
    <div class="product-detail-content">
      <button class="modal-close-btn">✕</button>
      
      <div class="detail-gallery">
        <div class="main-image-container">
          <img id="mainImage" src="${(product.images && product.images[0]) || product.image}" alt="${product.title}" />
        </div>
        <div class="thumbnail-gallery" id="thumbnailGallery">
          ${(product.images || [product.image]).map((img, i) => `
            <img src="${img}" alt="View ${i + 1}" class="thumbnail ${i === 0 ? 'active' : ''}" data-index="${i}" />
          `).join('')}
        </div>
      </div>
      
      <div class="detail-info">
        <h2>${product.title}</h2>
        <p class="detail-description">${product.description}</p>
        <p class="detail-price">Price: <strong>₹${product.price}</strong></p>
        
        <div class="contact-section">
          <button class="contact-btn contact-to-buy-btn" id="contactToBuyBtn">🛒 Contact to Buy</button>
          <div class="contact-options" id="contactOptions" style="display: none;">
            <button class="contact-option email-option" id="emailOptionBtn">
              <span class="option-icon">📧</span>
              <span class="option-text">Email Inquiry</span>
              <span class="option-desc">shanthanu.gatum.2000@gmail.com</span>
            </button>
            <button class="contact-option whatsapp-option" id="whatsappOptionBtn">
              <span class="option-icon">💬</span>
              <span class="option-text">WhatsApp Chat</span>
              <span class="option-desc">+91 92146 00804</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  lockScroll();
  
  // Close modal
  const closeModal = () => {
    modal.remove();
    unlockScroll();
  };
  
  modal.querySelector(".modal-close-btn").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  
  // Image gallery - thumbnail switching
  modal.querySelectorAll(".thumbnail").forEach(thumb => {
    thumb.addEventListener("click", (e) => {
      const idx = Number(e.target.dataset.index);
      const images = product.images || [product.image];
      modal.querySelector("#mainImage").src = images[idx];
      modal.querySelectorAll(".thumbnail").forEach(t => t.classList.remove("active"));
      e.target.classList.add("active");
    });
  });
  
  // Contact to Buy button - toggle options
  const contactBtn = modal.querySelector("#contactToBuyBtn");
  const contactOptions = modal.querySelector("#contactOptions");
  const mainImage = (product.images && product.images[0]) || product.image;
  
  contactBtn.addEventListener("click", () => {
    const isVisible = contactOptions.style.display !== "none";
    contactOptions.style.display = isVisible ? "none" : "flex";
    contactBtn.classList.toggle("active", !isVisible);
  });
  
  // Email contact option
  modal.querySelector("#emailOptionBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    const subject = encodeURIComponent("Inquiry for " + product.title);
    const body = encodeURIComponent(
      "Hi,\n\n" +
      "I'm interested in purchasing:\n\n" +
      "Product Name: " + product.title + "\n" +
      "Price: ₹" + product.price + "\n" +
      "Product Image: " + mainImage + "\n" +
      "Description: " + product.description + "\n\n" +
      "Please provide more details and availability.\n\n" +
      "Thank you"
    );
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
    closeModal();
  });
  
  // WhatsApp contact option
  modal.querySelector("#whatsappOptionBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    const message = encodeURIComponent(
      "Hi RK Plastic,\n\n" +
      "I'm interested in this product:\n\n" +
      "*Product:* " + product.title + "\n" +
      "*Price:* ₹" + product.price + "\n" +
      "*Description:* " + product.description + "\n" +
      "*Product Image:* " + mainImage + "\n\n" +
      "Could you please share more details and confirm availability?\n\n" +
      "Thank you"
    );
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message, "_blank");
    closeModal();
  });
  
  // Close options when clicking outside
  document.addEventListener("click", (e) => {
    if (!modal.contains(e.target) && contactOptions.style.display !== "none") {
      contactOptions.style.display = "none";
      contactBtn.classList.remove("active");
    }
  });
}

// Scroll lock functions for modal
function lockScroll() {
  document.body.style.overflow = "hidden";
}

function unlockScroll() {
  document.body.style.overflow = "";
}

// Listen for storage changes from other tabs/admin panel
window.addEventListener("storage", event => {
  if (event.key === RK_STORAGE_KEY) {
    console.log("Site data updated from admin panel");
    applySiteData(getSiteData());
  }
});

// Initial load on page ready
window.addEventListener("load", () => {
  applySiteData(getSiteData());
});

// Also apply on DOM ready for faster updates
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    applySiteData(getSiteData());
  });
} else {
  applySiteData(getSiteData());
}
