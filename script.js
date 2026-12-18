/* ================= API ================= */

const API_URL =
  "https://opensheet.elk.sh/1SzJ6PfHvEEJSkRN-Ne5uEVmOLrbst0OfdyPqVwRzkO8/Sheet2";

/* ================= PLACEHOLDER IMAGE ================= */
/* Built-in, so it always loads (no images/no-image.jpg file needed) */

const NO_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">
      <rect width="100%" height="100%" fill="#fdf0f4"/>
      <text x="50%" y="46%" font-size="64" text-anchor="middle">🌸</text>
      <text x="50%" y="64%" font-size="18" fill="#999"
        font-family="Arial" text-anchor="middle">No Image</text>
    </svg>`
  );

/* ================= STORAGE ================= */

let categoryData = {};
let newArrivalData = [];

let cart =
  JSON.parse(localStorage.getItem("cart")) || [];

/* ================= USER LOGIN ================= */

let userMobile =
  localStorage.getItem("userMobile") || "";

/* ================= SAVE MOBILE ================= */

function saveMobileNumber() {

  let mobile =
    prompt("Enter your mobile number");

  if (!mobile) return;

  mobile = mobile.trim();

  if (!/^[6-9]\d{9}$/.test(mobile)) {

    alert("Enter valid 10 digit mobile number");

    return;
  }

  userMobile = mobile;

  localStorage.setItem(
    "userMobile",
    mobile
  );

  alert("Mobile number saved successfully");
}

/* ================= AUTO LOGIN ================= */

function checkUserLogin() {

  if (!userMobile) {

    saveMobileNumber();
  }
}

/* ================= SUBCATEGORY IMAGES ================= */

const subCategoryImages = {

  flowers: {

   "🌸 raw flowers": {

      "rose":
        "https://drive.google.com/thumbnail?id=130_vgrEaMKH5WPb4F7rZfV5t8KQ7Hlql&sz=w1000",

      "chamanthi":
        "https://drive.google.com/thumbnail?id=1xtdQTVjiWgbO8sxNQwRsmd0rUC0efK8g&sz=w1000",

      "threaded":
        "https://drive.google.com/thumbnail?id=1rJk3_XHeVR0KLlUKscisiDyvNkp2X4X0&sz=w1000"

    },


    "👶 baby": {

      "jadai":
        "https://drive.google.com/thumbnail?id=1b8O7xiRoIhDmGOKBxOU45bxFfeRlNbm4&sz=w1000",

      "decoration":
        "https://drive.google.com/thumbnail?id=1VjO33t-Iq0NdsaXQN15RrL9sC9N_aM2h&sz=w1000",

      "malai":
        "https://drive.google.com/thumbnail?id=1pm0Gxi9e0zl7IZDxXdjG5Qh7GQVxSlyD&sz=w1000"
    },

   "👩 puberty": {

      jadai:
        "https://drive.google.com/thumbnail?id=1bAYErvna1ajEf4-1XHUudYTYp7zKP65R&sz=w1000",

       decoration:
        "https://drive.google.com/thumbnail?id=1qFuBCaizn8WenvWPKnNTr4W9VORsxgB-&sz=w1000",

      malai:
        "https://drive.google.com/thumbnail?id=1tG4B6tL2U7HKwH2OLQy8SISG_XTWtfPe&sz=w1000"
    },

    "💍 engagement": {

      "malai":
        "https://drive.google.com/thumbnail?id=1s6-LDMmFgDxpELMtEC85huzXgDWnHj3v&sz=w1000",

      "decoration":
        "https://drive.google.com/thumbnail?id=1qFuBCaizn8WenvWPKnNTr4W9VORsxgB-&sz=w1000",

      "jadai":
        "https://drive.google.com/thumbnail?id=1Mu36xdBEvEhoo8slv48_E7G2YQeRRida&sz=w1000"
    },
    
   "👰🤵 wedding": {

      "malai":
        "https://drive.google.com/thumbnail?id=1s6-LDMmFgDxpELMtEC85huzXgDWnHj3v&sz=w1000",

      "decoration":
        "https://drive.google.com/thumbnail?id=1qFuBCaizn8WenvWPKnNTr4W9VORsxgB-&sz=w1000",

      "jadai":
        "https://drive.google.com/thumbnail?id=1Mu36xdBEvEhoo8slv48_E7G2YQeRRida&sz=w1000"
    },

	"🤰 baby shower": {

      "jadai":
        "https://drive.google.com/thumbnail?id=1b8O7xiRoIhDmGOKBxOU45bxFfeRlNbm4&sz=w1000",

      "decoration":
        "https://drive.google.com/thumbnail?id=1VjO33t-Iq0NdsaXQN15RrL9sC9N_aM2h&sz=w1000",

      "malai":
        "https://drive.google.com/thumbnail?id=1pm0Gxi9e0zl7IZDxXdjG5Qh7GQVxSlyD&sz=w1000"
    },

    "🏡 house warming": {

      "jadai":
        "https://drive.google.com/thumbnail?id=1jYMhc-KqoL7oKd7wXrda_hEWsnvFBoyu&sz=w1000",

      "decoration":
        "https://drive.google.com/thumbnail?id=1XOVsn3ENf-rMpfi5DfQ7h68bfC1y9ptf&sz=w1000",

      "malai":
        "https://drive.google.com/thumbnail?id=1OOu2BqXjp0_s0yUauXyKQVU6yCdgEDzf&sz=w1000"
    }
  }
};

/* ================= FETCH DATA ================= */

async function fetchSheetData() {

  try {

    const response =
      await fetch(API_URL);

    const rows =
      await response.json();

    processSheetData(rows);

  } catch (error) {

    console.error("FETCH ERROR:", error);
  }
}

/* ================= GOOGLE DRIVE IMAGE ================= */

function convertDriveImage(url) {

  if (!url) {

    return NO_IMAGE;
  }

  url = String(url).trim();

  if (!url) {

    return NO_IMAGE;
  }

  /* Google Drive: supports all link styles
     - /file/d/ID/view?usp=sharing
     - /open?id=ID
     - /uc?id=ID
     - /thumbnail?id=ID                       */

  if (
    url.includes("drive.google.com") ||
    url.includes("docs.google.com")
  ) {

    const match =
      url.match(/\/d\/([a-zA-Z0-9_-]{10,})/) ||
      url.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);

    if (match && match[1]) {

      return `https://lh3.googleusercontent.com/d/${match[1]}=w1000`;
    }
  }

  /* Google Photos share links (photos.app.goo.gl)
     are album pages, NOT images - they can never
     load inside <img>. Show placeholder instead. */

  if (
    url.includes("photos.app.goo.gl") ||
    url.includes("photos.google.com")
  ) {

    console.warn(
      "Google Photos link cannot be used as image. Upload it to Google Drive instead:",
      url
    );

    return NO_IMAGE;
  }

  return url;
}


/* ================= PROCESS DATA ================= */

function processSheetData(rows) {

  categoryData = {};
  newArrivalData = [];
  sheetBanners = [];

  rows.forEach(row => {

    const type =
      (row.type || "")
        .trim()
        .toLowerCase();

    const mainCategory =
      (row.main_category || "")
        .trim()
        .toLowerCase();

    const categoryTitle =
      (row.category_title || "")
        .trim()
        .toLowerCase();

    const subCategory =
      (row.sub_category || "")
        .trim()
        .toLowerCase();

    const image =
      convertDriveImage(row.image);

    /* ================= BANNER ROWS ================= */
    /* Sheet row with type = banner:
       product_name   -> banner title
       category_title -> small line of text
       sub_category   -> button: jada / maala / gajamala / whatsapp / any link
       main_category  -> small tag (e.g. "New", "Offer")
       image          -> photo (optional)                                    */

    if (type === "banner") {

      sheetBanners.push({
        title: row.product_name || "",
        text: row.category_title || "",
        link: (row.sub_category || "").trim(),
        tag: row.main_category || "",
        img: row.image ? image : ""
      });

      return;
    }

    const product = {

      name:
        row.product_name || "No Name",

      price:
        Number(row.price) || 0,

      img:
        image
    };

    if (!mainCategory || !subCategory) return;

   /* ================= NEW ARRIVAL ================= */

if (type === "new_arrival") {

  let main =
    newArrivalData.find(
      item => item.category === mainCategory
    );

  if (!main) {

    main = {

      category: mainCategory,

      products: []
    };

    newArrivalData.push(main);
  }

  main.products.push({

    ...product,

    subcategory: subCategory,

    title: categoryTitle
  });
}

    /* ================= NORMAL CATEGORY ================= */

    else {

      if (!categoryData[mainCategory]) {

        categoryData[mainCategory] = [];
      }

      let category =
        categoryData[mainCategory].find(
          item => item.title === categoryTitle
        );

      if (!category) {

        category = {

          title: categoryTitle,

          subcategories: []
        };

        categoryData[mainCategory].push(category);
      }

      let sub =
        category.subcategories.find(
          item => item.name === subCategory
        );

      if (!sub) {

        sub = {

          name: subCategory,

          products: []
        };

        category.subcategories.push(sub);
      }

      sub.products.push(product);
    }
  });

  /* ================= CUSTOM CATEGORY ORDER ================= */

 const desiredOrder = [
  "🌸 raw flowers",
  "👶 baby",
  "👩 puberty",
  "💍 engagement",
  "👰🤵 wedding",
  "🤰 baby shower",
  "🏡 house warming"
];

  Object.keys(categoryData).forEach(mainCategory => {

    categoryData[mainCategory].sort((a, b) => {

      const orderA =
        desiredOrder.indexOf(a.title);

      const orderB =
        desiredOrder.indexOf(b.title);

      const finalA =
        orderA === -1 ? 999 : orderA;

      const finalB =
        orderB === -1 ? 999 : orderB;

      return finalA - finalB;
    });
  });

 

  /* ================= LOAD PAGE ================= */

  loadPageData();
}


/* ================= RENDER SUB CATEGORIES ================= */

function renderSubCategories(data, containerId) {

  const container =
    document.getElementById(containerId);

  if (!container || !data) return;

  let html = "";

  data.forEach((cat, catIndex) => {

    html += `

      <div class="category-section">

        <h2 class="category-title">
          ${cat.title}
        </h2>

        <div class="grid">
    `;

    cat.subcategories.forEach((sub, subIndex) => {

      const mainCategory =
        containerId
          .replace("Categories", "")
          .trim()
          .toLowerCase();

      const categoryKey =
        cat.title
          .trim()
          .toLowerCase();

      const subKey =
        sub.name
          .trim()
          .toLowerCase();

      const image =
        subCategoryImages?.[mainCategory]?.[categoryKey]?.[subKey]
        || sub.products[0]?.img
        || NO_IMAGE;

      html += `

        <div
          class="card subcategory-card"
          onclick="showProducts('${containerId}', ${catIndex}, ${subIndex})"
        >

          <img referrerpolicy="no-referrer"
            src="${image}"
            alt="${sub.name}"
            onerror="this.onerror=null; this.src=NO_IMAGE"
          >

          <div class="subcategory-info">

            <h4>${sub.name}</h4>

            <p>Click to View</p>

          </div>

        </div>
      `;
    });

    html += `
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

/* ================= FLOWERS: 3 MAIN GROUPS ================= */
/*
   Flowers page shows only these 3 cards.
   "match" = sub_category values from the Google Sheet
   (case does not matter). Add more spellings if needed.
*/

const FLOWER_GROUPS = [

  {
    key: "jada",
    name: "Jada",
    icon: "🌺",
    tagline: "Bridal & function hair jada",
    match: ["jadai", "jada", "jadai set"]
  },

  {
    key: "maala",
    name: "Maala",
    icon: "🌼",
    tagline: "Fresh flower garlands",
    match: ["malai", "maala", "mala", "maalai"]
  },

  {
    key: "gajamala",
    name: "Gaja Mala",
    icon: "💐",
    tagline: "Grand garlands for weddings & events",
    match: ["decoration", "gaja malai", "gaja mala", "gajamala", "gajamalai", "gaja maala"]
  }
];

/* Collect all flower products for one group */

function getFlowerGroupProducts(group) {

  const flowers =
    categoryData["flowers"] || [];

  const products = [];

  const seen = new Set();

  flowers.forEach(cat => {

    cat.subcategories.forEach(sub => {

      if (!group.match.includes(sub.name)) return;

      sub.products.forEach(p => {

        const key = p.name + "-" + p.price;

        if (seen.has(key)) return;

        seen.add(key);

        products.push({

          ...p,

          occasion: cat.title,

          subName: sub.name
        });
      });
    });
  });

  return products;
}

/* Render the 3 cards */

function renderFlowerGroups(fromHistory) {

  /* In-page Back: step back in history if we pushed a category */

  if (!fromHistory && history.state && history.state.flowerGroup) {

    history.back();

    return;
  }

  /* Clear "#jada" from the address when showing the 3 cards */

  if (location.hash) {

    history.replaceState(null, "", location.pathname + location.search);
  }


  const container =
    document.getElementById("flowersCategories");

  if (!container) return;

  /* Show the home banner again */

  document.body.classList.remove("viewing-group");

  let html = `<div class="flower-groups">`;

  FLOWER_GROUPS.forEach(group => {

    const products =
      getFlowerGroupProducts(group);

    const cover =
      products.find(p => p.img && p.img !== NO_IMAGE)?.img;

    const media = cover
      ? `<img
           referrerpolicy="no-referrer"
           src="${cover}"
           alt="${group.name}"
           onerror="this.onerror=null; this.src=NO_IMAGE"
         >`
      : `<div class="flower-group-icon">${group.icon}</div>`;

    html += `

      <div
        class="flower-group-card"
        onclick="showFlowerGroup('${group.key}')"
      >

        <div class="flower-group-media">
          ${media}
        </div>

        <div class="flower-group-body">

          <h3>${group.icon} ${group.name}</h3>

          <p>${group.tagline}</p>

          <span class="flower-group-count">
            ${products.length} product${products.length === 1 ? "" : "s"}
          </span>

          <span class="flower-group-btn">
            View Products
          </span>

        </div>

      </div>
    `;
  });

  html += `</div>`;

  container.innerHTML = html;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Show products of one group */

function showFlowerGroup(groupKey, fromHistory) {

  /* Put the category in the address, e.g. index.html#jada,
     so the phone Back button and product-page Back return here */

  if (!fromHistory && location.hash !== "#" + groupKey) {

    history.pushState({ flowerGroup: groupKey }, "", "#" + groupKey);
  }


  const container =
    document.getElementById("flowersCategories");

  const group =
    FLOWER_GROUPS.find(g => g.key === groupKey);

  if (!container || !group) return;

  const products =
    getFlowerGroupProducts(group);

  /* Hide the big banner so products show first */

  document.body.classList.add("viewing-group");

  let html = `

    <button
      class="back-btn"
      onclick="renderFlowerGroups()"
    >
      ⬅ Back
    </button>

    <h2 class="product-title">
      ${group.icon} ${group.name}
    </h2>
  `;

  if (!products.length) {

    html += `

      <div class="flower-empty">

        <p>No ${group.name} products yet.</p>

        <p>
          Call or WhatsApp us to order
          ${group.name} 🌸
        </p>

      </div>
    `;

    container.innerHTML = html;

    return;
  }

  html += `<div class="grid">`;

  products.forEach(p => {

    const safeName =
      p.name.replace(/'/g, "\\'");

    html += `

      <div
        class="card product-card"
        onclick="openProductPage(
          '${safeName}',
          ${p.price},
          '${p.img}',
          'flowers',
          '${group.name}'
        )"
      >

        <button
          class="add-btn"
          onclick="event.stopPropagation(); addToCart('${safeName}', ${p.price}, '${p.img}')"
        >
          ➕
        </button>

        <img
          referrerpolicy="no-referrer"
          src="${p.img}"
          alt="${p.name}"
          loading="lazy"
          onerror="this.onerror=null; this.src=NO_IMAGE"
        >

        <h4>${p.name}</h4>

        <p>₹${p.price}</p>

      </div>
    `;
  });

  html += `</div>`;

  container.innerHTML = html;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ================= PROMO BANNER SLIDER ================= */
/*
   Shown at the top of the home page.
   If the Google Sheet has rows with type = "banner",
   those are used. Otherwise these default banners show.
*/

let sheetBanners = [];

const DEFAULT_BANNERS = [

  {
    tag: "Bridal Collection",
    title: "Handcrafted Bridal Jada",
    text: "Fresh roses & jasmine, made to order for your special day",
    link: "jada",
    img: "images/banner-jada.webp"
  },

  {
    tag: "Wedding Garlands",
    title: "Grand Maala & Gaja Mala",
    text: "Rose garlands with jasmine & rose pendants for every ceremony",
    link: "maala",
    img: "images/banner-maala.webp"
  },

  {
    tag: "Book Early",
    title: "Order on WhatsApp",
    text: "Tell us your function date and we'll prepare everything fresh",
    link: "whatsapp",
    img: "images/banner-billai.webp"
  }
];

let bannerIndex = 0;
let bannerTimer = null;

function bannerButton(link) {

  const key = (link || "").toLowerCase().replace(/\s+/g, "");

  const group =
    FLOWER_GROUPS.find(g =>
      g.key === key || g.name.toLowerCase().replace(/\s+/g, "") === key
    );

  if (group) {

    return {
      label: `Shop ${group.name}`,
      action: `showFlowerGroup('${group.key}')`
    };
  }

  if (key === "whatsapp") {

    return {
      label: "💬 Chat on WhatsApp",
      action: `window.open('https://wa.me/918903686085?text=' + encodeURIComponent('Hello Thaj Store, I want to place an order'), '_blank')`
    };
  }

  if (/^https?:\/\//i.test(link)) {

    return {
      label: "View More",
      action: `window.open('${link.replace(/'/g, "%27")}', '_blank')`
    };
  }

  return null;
}

function renderBanners() {

  const box =
    document.getElementById("promoBanner");

  if (!box) return;

  const banners =
    sheetBanners.length ? sheetBanners : DEFAULT_BANNERS;

  let slides = "";
  let dots = "";

  banners.forEach((b, i) => {

    const btn = bannerButton(b.link);

    slides += `

      <div class="promo-slide">

        <div class="promo-text">

          ${b.tag ? `<span class="promo-tag">${b.tag}</span>` : ""}

          <h2>${b.title}</h2>

          ${b.text ? `<p>${b.text}</p>` : ""}

          ${btn ? `<button class="promo-btn" onclick="${btn.action}">${btn.label}</button>` : ""}

        </div>

        <div class="promo-media">

          ${b.img
            ? `<img src="${b.img}" alt="${b.title}" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('no-img'); this.remove()">`
            : ""}

          <span class="promo-flower">✿</span>

        </div>

      </div>
    `;

    dots += `<button class="promo-dot" aria-label="Banner ${i + 1}" onclick="goToBanner(${i}, true)"></button>`;
  });

  box.innerHTML = `

    <div class="promo-track">${slides}</div>

    ${banners.length > 1 ? `
      <button class="promo-arrow prev" aria-label="Previous" onclick="goToBanner(bannerIndex - 1, true)">‹</button>
      <button class="promo-arrow next" aria-label="Next" onclick="goToBanner(bannerIndex + 1, true)">›</button>
      <div class="promo-dots">${dots}</div>
    ` : ""}
  `;

  bannerIndex = 0;

  goToBanner(0);

  startBannerAutoPlay();

  setupBannerSwipe(box);
}

function goToBanner(i, byUser) {

  const box =
    document.getElementById("promoBanner");

  if (!box) return;

  const slides =
    box.querySelectorAll(".promo-slide");

  if (!slides.length) return;

  bannerIndex = (i + slides.length) % slides.length;

  box.querySelector(".promo-track").style.transform =
    `translateX(-${bannerIndex * 100}%)`;

  box.querySelectorAll(".promo-dot").forEach((d, k) =>
    d.classList.toggle("active", k === bannerIndex)
  );

  if (byUser) startBannerAutoPlay();
}

function startBannerAutoPlay() {

  clearInterval(bannerTimer);

  bannerTimer =
    setInterval(() => goToBanner(bannerIndex + 1), 5000);
}

function setupBannerSwipe(box) {

  if (box.dataset.swipe) return;

  box.dataset.swipe = "1";

  let startX = 0;

  box.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  box.addEventListener("touchend", e => {

    const dx = e.changedTouches[0].clientX - startX;

    if (Math.abs(dx) > 40) {
      goToBanner(bannerIndex + (dx < 0 ? 1 : -1), true);
    }
  });

  /* Pause while the mouse is over the banner */

  box.addEventListener("mouseenter", () => clearInterval(bannerTimer));

  box.addEventListener("mouseleave", startBannerAutoPlay);
}

/* Phone Back / Forward between category list and the 3 cards */

window.addEventListener("popstate", () => {

  if (!document.getElementById("flowersCategories")) return;

  const key = location.hash.replace("#", "");

  if (FLOWER_GROUPS.some(g => g.key === key)) {

    showFlowerGroup(key, true);

  } else {

    renderFlowerGroups(true);
  }
});

/* ================= SHOW PRODUCTS ================= */

function showProducts(containerId, catIndex, subIndex) {

  const dataMap = {

    flowersCategories:
      categoryData["flowers"],

    groceryCategories:
      categoryData["grocery"],

    dryfruitsCategories:
      categoryData["dryfruits"],

    giftsCategories:
      categoryData["gifts"],

    electronicsCategories:
      categoryData["electronics"],

    birthdayCategories:
      categoryData["birthday"]
  };

  const data =
    dataMap[containerId];

  if (!data) return;

  const sub =
    data[catIndex]
      .subcategories[subIndex];

  const container =
    document.getElementById(containerId);

  let html = `

    <button
      class="back-btn"
      onclick="goBack('${containerId}')"
    >
      ⬅ Back
    </button>

    <h2 class="product-title">
      ${sub.name}
    </h2>

    <div class="grid">
  `;

  sub.products.forEach(p => {

    const safeName =
      p.name.replace(/'/g, "\\'");

    html += `

      <div
  class="card product-card"
  onclick="openProductPage(
    '${safeName}',
    ${p.price},
    '${p.img}',
    '${containerId}',
    '${sub.name}'
  )"
>

        <button
          class="add-btn"
          onclick="event.stopPropagation(); addToCart('${safeName}', ${p.price}, '${p.img}')"
        >
          ➕
        </button>

        <img referrerpolicy="no-referrer"
          src="${p.img}"
          alt="${p.name}"
          onerror="this.onerror=null; this.src=NO_IMAGE"
        >

        <h4>${p.name}</h4>

        <p>₹${p.price}</p>

      </div>
    `;
  });

  html += `
    </div>
  `;

  container.innerHTML = html;
}

/* ================= GO BACK ================= */

function goBack(containerId) {

  const map = {

    flowersCategories:
      categoryData["flowers"],

    groceryCategories:
      categoryData["grocery"],

    dryfruitsCategories:
      categoryData["dryfruits"],

    giftsCategories:
      categoryData["gifts"],

    electronicsCategories:
      categoryData["electronics"],

    birthdayCategories:
      categoryData["birthday"]
  };

  renderSubCategories(
    map[containerId],
    containerId
  );
}

/* ================= RENDER NEW ARRIVALS ================= */

function renderNewArrivals() {

  const container =
    document.getElementById("new-arrivals");

  if (!container) return;

  let html = "";

  newArrivalData.forEach(category => {

    html += `

      <div class="latest-category-wrapper">

        <h2 class="latest-category-title">

          ${category.category} New Arrivals

        </h2>

        <div class="new-arrival-row">
    `;

    category.products.forEach(product => {

      const safeName =
        product.name.replace(/'/g, "\\'");

      html += `

        <div
  class="card new-arrival-card"
  onclick="openProductPage(
    '${safeName}',
    ${product.price},
    '${product.img}',
    '${category.category}',
    '${product.subcategory}'
  )"
>

          <button
            class="add-btn"
            onclick="event.stopPropagation(); addToCart(
              '${safeName}',
              ${product.price},
              '${product.img}'
            )"
          >
            ➕
          </button>

          <img referrerpolicy="no-referrer"
            src="${product.img}"
            alt="${product.name}"
            onerror="this.onerror=null; this.src=NO_IMAGE"
          >

          <h4>
            ${product.name}
          </h4>

          <p>
            ₹${product.price}
          </p>

          <small>
            ${product.subcategory}
          </small>

        </div>
      `;
    });

    html += `
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}


/* ================= UPDATE CART ================= */

function updateCart() {

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  const cartCount =
    document.getElementById("cart-count");

  if (cartCount) {

    const totalQty =
      cart.reduce(
        (sum, item) => sum + item.qty,
        0
      );

    cartCount.innerText = totalQty;
  }
}

/* ================= ADD TO CART ================= */

function addToCart(name, price, img = "") {

  const existing =
    cart.find(item => item.name === name);

  if (existing) {

    existing.qty += 1;

  } else {

    cart.push({

      name,
      price,
      img,
      qty: 1
    });
  }

  updateCart();

  renderCartPage();

  alert(name + " added to cart");
}

/* ================= RENDER CART PAGE ================= */

/* ================= RENDER CART PAGE ================= */

function renderCartPage() {

  const container =
    document.getElementById("cart-items");

  const totalDiv =
    document.getElementById("cart-total");

  const emptyCart =
    document.getElementById("empty-cart");

  const summaryItems =
    document.getElementById("summary-items");

  if (!container) return;

  container.innerHTML = "";

  /* ================= EMPTY CART ================= */

  if (cart.length === 0) {

    if (emptyCart) {
      emptyCart.style.display = "block";
    }

    if (totalDiv) {
      totalDiv.innerHTML = "";
    }

    if (summaryItems) {
      summaryItems.innerHTML = "0";
    }

    return;

  } else {

    if (emptyCart) {
      emptyCart.style.display = "none";
    }
  }

  /* ================= CART ITEMS ================= */

  let total = 0;

  let totalQty = 0;

  cart.forEach((item, index) => {

    const subtotal =
      item.price * item.qty;

    total += subtotal;

    totalQty += item.qty;

    container.innerHTML += `

      <div class="card cart-card">

        <img referrerpolicy="no-referrer"
          src="${item.img}"
          alt="${item.name}"
          onerror="this.onerror=null; this.src=NO_IMAGE"
        >

        <div class="cart-info">

          <h3>${item.name}</h3>

          <p>Price: ₹${item.price}</p>

          <div class="qty-controls">

            <button onclick="changeQty(${index}, 'minus')">
              ➖
            </button>

            <span>${item.qty}</span>

            <button onclick="changeQty(${index}, 'plus')">
              ➕
            </button>

          </div>

          <h4>
            Total: ₹${subtotal}
          </h4>

          <button
            class="remove-btn"
            onclick="removeFromCart(${index})"
          >
            Remove
          </button>

        </div>

      </div>
    `;
  });

  /* ================= UPDATE TOTAL ================= */

  if (totalDiv) {

    totalDiv.innerHTML =
      `₹${total}`;
  }

  /* ================= UPDATE ITEM COUNT ================= */

  if (summaryItems) {

    summaryItems.innerHTML =
      totalQty;
  }
}
/* ================= CHANGE QUANTITY ================= */

function changeQty(index, action) {

  if (action === "plus") {

    cart[index].qty += 1;
  }

  if (action === "minus") {

    cart[index].qty -= 1;

    if (cart[index].qty <= 0) {

      cart.splice(index, 1);
    }
  }

  updateCart();

  renderCartPage();
}

/* ================= REMOVE ITEM ================= */

function removeFromCart(index) {

  cart.splice(index, 1);

  updateCart();

  renderCartPage();
}

/* ================= WHATSAPP CHECKOUT ================= */

function checkoutWhatsApp() {

  if (cart.length === 0) {

    alert("Your cart is empty");

    return;
  }

  if (!userMobile) {

    saveMobileNumber();

    if (!userMobile) return;
  }

  let total = 0;

  let message =
    "🛒 *New Order* \n\n";

  message +=
    `📱 Mobile: ${userMobile}\n\n`;

  cart.forEach(item => {

    const subtotal =
      item.price * item.qty;

    total += subtotal;

    message +=
      `📦 Product: ${item.name}\n` +
      `Qty: ${item.qty}\n` +
      `Price: ₹${item.price}\n` +
      `Subtotal: ₹${subtotal}\n\n`;
  });

  message +=
    `💰 Total Amount: ₹${total}`;

  const encodedMessage =
    encodeURIComponent(message);

  const phone =
    "918903686085";

  window.open(
    `https://wa.me/${phone}?text=${encodedMessage}`,
    "_blank"
  );

  clearCart();
}

/* ================= RAZORPAY PAYMENT ================= */

function payNow() {

  if (cart.length === 0) {

    alert("Your cart is empty");

    return;
  }

  if (!userMobile) {

    saveMobileNumber();

    if (!userMobile) return;
  }

  let total = 0;

  cart.forEach(item => {

    total += item.price * item.qty;
  });

  const options = {

    key: "rzp_live_SnUXDw3jo9tMFs",

    amount: total * 100,

    currency: "INR",

    name: "Thaj Store",

    description: "Thaj Store Order Payment",

    image: "images/logo.png",

    handler: function(response) {

      alert(
        "Payment Successful!\nPayment ID: " +
        response.razorpay_payment_id
      );

      sendPaymentWhatsApp(
        response.razorpay_payment_id,
        total
      );

      clearCart();
    },

    prefill: {

      name: "Thaj Store Customer",

      email: "",

      contact: userMobile
    },

    notes: {

      mobile: userMobile
    },

    theme: {

      color: "#3399cc"
    }
  };

  const rzp =
    new Razorpay(options);

  rzp.open();
}

/* ================= SEND PAYMENT TO WHATSAPP ================= */

function sendPaymentWhatsApp(paymentId, total) {

  let message =
    "✅ *Payment Successful* \n\n";

  message +=
    `📱 Mobile: ${userMobile}\n\n`;

  cart.forEach(item => {

    message +=
      `📦 Product: ${item.name}\n` +
      `Qty: ${item.qty}\n` +
      `Price: ₹${item.price}\n\n`;
  });

  message +=
    `💰 Total Amount: ₹${total}\n\n`;

  message +=
    `🆔 Payment ID: ${paymentId}`;

  const encodedMessage =
    encodeURIComponent(message);

  const phone =
    "918903686085";

  window.open(
    `https://wa.me/${phone}?text=${encodedMessage}`,
    "_blank"
  );
}

/* ================= CLEAR CART ================= */

function clearCart() {

  cart = [];

  localStorage.removeItem("cart");

  updateCart();

  renderCartPage();
}

/* ================= LOAD PAGE ================= */

function loadPageData() {

  /* FLOWERS PAGE */

  if (
    document.getElementById("flowersCategories")
  ) {

    /* Only 3 groups: Jada, Maala, Gaja Mala
       (or the category in the address, e.g. #jada) */

    const hashKey =
      location.hash.replace("#", "");

    if (FLOWER_GROUPS.some(g => g.key === hashKey)) {

      showFlowerGroup(hashKey, true);

    } else {

      renderFlowerGroups(true);
    }

    renderBanners();
  }

  /* GROCERY PAGE */

  if (
    document.getElementById("groceryCategories")
  ) {

    renderSubCategories(
      categoryData["grocery"],
      "groceryCategories"
    );
  }

  /* DRY FRUITS PAGE */

  if (
    document.getElementById("dryfruitsCategories")
  ) {

    renderSubCategories(
      categoryData["dryfruits"],
      "dryfruitsCategories"
    );
  }

  /* GIFTS PAGE */

  if (
    document.getElementById("giftsCategories")
  ) {

    renderSubCategories(
      categoryData["gifts"],
      "giftsCategories"
    );
  }

  /* ELECTRONICS PAGE */

  if (
    document.getElementById("electronicsCategories")
  ) {

    renderSubCategories(
      categoryData["electronics"],
      "electronicsCategories"
    );
  }

  /* BIRTHDAY PAGE */

  if (
    document.getElementById("birthdayCategories")
  ) {

    renderSubCategories(
      categoryData["birthday"],
      "birthdayCategories"
    );
  }

  /* HOME PAGE */

  renderNewArrivals();

  updateCart();

  renderCartPage();

  /* PRODUCT PAGE (refresh with latest sheet price) */

  loadProductDetails();

  /* SEARCH */

  setupGlobalSearch();
}

/* ================= GLOBAL SEARCH ================= */

let searchInitialized = false;

function setupGlobalSearch() {

  if (searchInitialized) return;

  const searchInput =
    document.getElementById("searchInput");

  const resultsBox =
    document.getElementById("searchResults");

  if (!searchInput || !resultsBox) {

    return;
  }

  searchInitialized = true;

  searchInput.addEventListener(
    "input",
    function () {

      const query =
        this.value
          .trim()
          .toLowerCase();

      /* EMPTY */

      if (!query) {

        resultsBox.innerHTML = "";

        resultsBox.style.display = "none";

        return;
      }

      /* GET PRODUCTS */

      const allProducts =
        getAllProducts();

      /* FILTER ONLY NAMES */

      const matchedProducts =
        allProducts.filter(product => {

          return (
            product.name &&
            product.name
              .toLowerCase()
              .includes(query)
          );
        });

      /* REMOVE DUPLICATE NAMES */

      const uniqueNames = [];

      const used = new Set();

      matchedProducts.forEach(product => {

        const name =
          product.name.trim();

        if (!used.has(name)) {

          used.add(name);

          uniqueNames.push(product);
        }
      });

      /* LIMIT */

      const suggestions =
        uniqueNames.slice(0, 8);

      renderSearchSuggestions(
        suggestions,
        resultsBox
      );
    }
  );

  /* CLICK OUTSIDE */

  document.addEventListener(
    "click",
    function (e) {

      if (
        !searchInput.contains(e.target) &&
        !resultsBox.contains(e.target)
      ) {

        resultsBox.style.display = "none";
      }
    }
  );

  /* FOCUS */

  searchInput.addEventListener(
    "focus",
    function () {

      if (
        resultsBox.innerHTML.trim() !== ""
      ) {

        resultsBox.style.display = "block";
      }
    }
  );
}

/* ================= SEARCH SUGGESTIONS ================= */

function renderSearchSuggestions(products, container) {

  /* EMPTY */

  if (!products.length) {

    container.innerHTML = `

      <div class="search-empty">

        No products found

      </div>

    `;

    container.style.display = "block";

    return;
  }

  let html = "";

  products.forEach(product => {

    const safeName =
      product.name.replace(/'/g, "\\'");

    html += `

      <div
  class="search-suggestion"
  onclick="openProductPage(
    '${safeName}',
    ${product.price},
    '${product.img}',
    '${product.category}',
    '${product.subcategory}'
  )"
>

        <span class="search-icon">
          🔍
        </span>

        <span class="search-text">
          ${product.name}
        </span>

      </div>

    `;
  });

  container.innerHTML = html;

  container.style.display = "block";
}

/* ================= SHOW SEARCH PRODUCTS ================= */

function showSearchProducts(productName) {

  const resultsBox =
    document.getElementById("searchResults");

  const searchInput =
    document.getElementById("searchInput");

  searchInput.value = productName;

  const allProducts =
    getAllProducts();

  const filteredProducts =
    allProducts.filter(product => {

      return (
        product.name &&
        product.name
          .toLowerCase()
          .includes(
            productName.toLowerCase()
          )
      );
    });

  renderFullSearchResults(
    filteredProducts,
    resultsBox
  );
}

/* ================= FULL SEARCH RESULTS ================= */

function renderFullSearchResults(products, container) {

  if (!products.length) {

    container.innerHTML = `

      <div class="search-empty">

        No products found

      </div>

    `;

    return;
  }

  let html = "";

  products.forEach(product => {

    const safeName =
      product.name.replace(/'/g, "\\'");

    html += `

      <div
  class="search-item"
  onclick="openProductPage(
    '${safeName}',
    ${product.price},
    '${product.img}',
    '${product.category}',
    '${product.subcategory}'
  )"
>

        <img referrerpolicy="no-referrer"
          src="${product.img}"
          alt="${product.name}"
          onerror="this.onerror=null; this.src=NO_IMAGE"
        >

        <div class="search-info">

          <h4>
            ${product.name}
          </h4>

          <p>
            ₹${product.price}
          </p>

          <small>
            ${product.subcategory}
          </small>

        </div>

        <button
          class="search-add-btn"
          onclick="event.stopPropagation(); addToCart(
  '${safeName}',
  ${product.price},
  '${product.img}'
)"
        >
          ➕
        </button>

      </div>

    `;
  });

  container.innerHTML = html;

  container.style.display = "block";
}

/* ================= GET ALL PRODUCTS ================= */

function getAllProducts() {

  let products = [];

  Object.keys(categoryData).forEach(mainCategory => {

    const categories =
      categoryData[mainCategory];

    if (!categories) return;

    categories.forEach(category => {

      if (!category.subcategories) return;

      category.subcategories.forEach(sub => {

        if (!sub.products) return;

        sub.products.forEach(product => {

          products.push({

  name:
    product.name || "No Name",

  price:
    product.price || 0,

  img:
    product.img ||
    NO_IMAGE,

  category:
    mainCategory || "",

  subcategory:
    sub.name || ""
});
        });
      });
    });
  });

  /* REMOVE DUPLICATES */

  const uniqueProducts = [];

  const seen = new Set();

  products.forEach(product => {

    const key =
      product.name + "-" + product.price;

    if (!seen.has(key)) {

      seen.add(key);

      uniqueProducts.push(product);
    }
  });

  return uniqueProducts;
}


/* ================= PRODUCT DETAILS PAGE ================= */

function openProductPage(name, price, img, category, subcategory) {

  const product = {

    name,
    price,
    img,
    category,
    subcategory
  };

  localStorage.setItem(
    "selectedProduct",
    JSON.stringify(product)
  );

  /* Product details go in the link, so the page
     can be shared and opened on any phone */

  window.location.href =
    "product.html?" + buildProductQuery(product);
}

/* ================= SHARE: LINK HELPERS ================= */

function buildProductQuery(product) {

  const params = new URLSearchParams();

  params.set("name", product.name || "");
  params.set("price", product.price || 0);
  /* Skip built-in placeholder so links stay short */

  if (product.img && !product.img.startsWith("data:")) {

    params.set("img", product.img);
  }
  params.set("cat", product.category || "");
  params.set("sub", product.subcategory || "");

  return params.toString();
}

function getProductFromUrl() {

  const params =
    new URLSearchParams(window.location.search);

  const name = params.get("name");

  if (!name) return null;

  return {

    name,

    price:
      Number(params.get("price")) || 0,

    img:
      params.get("img") || NO_IMAGE,

    category:
      params.get("cat") || "",

    subcategory:
      params.get("sub") || ""
  };
}

function getProductShareUrl(product) {

  const base =
    window.location.origin +
    window.location.pathname.replace(/[^/]*$/, "") +
    "product.html";

  return base + "?" + buildProductQuery(product);
}

/* ================= SHARE PRODUCT ================= */
/*
   Click "Share" -> a share panel always opens.
   WhatsApp first, then Facebook, Telegram,
   Copy Link, and "More apps" (phone share sheet,
   only on https sites that support it).
*/

let currentProduct = null;

function getShareText() {

  return `🌸 ${currentProduct.name} - ₹${currentProduct.price}\nOrder from Thaj Store: `;
}

function isMobile() {

  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

/* Open a link: same tab on phones (apps open directly,
   popups are often blocked), new tab on computers */

function openShareLink(link) {

  if (isMobile()) {

    window.location.href = link;

  } else {

    const win = window.open(link, "_blank");

    if (!win) window.location.href = link;
  }
}

function buildShareModal() {

  if (document.getElementById("share-modal")) return;

  const modal = document.createElement("div");

  modal.id = "share-modal";

  modal.className = "share-modal";

  modal.innerHTML = `

    <div class="share-sheet" onclick="event.stopPropagation()">

      <div class="share-sheet-head">

        <h3>Share this product</h3>

        <button class="share-close" onclick="closeShareModal()">✕</button>

      </div>

      <p id="share-product-name" class="share-product-name"></p>

      <div class="share-options">

        <button class="share-opt whatsapp" onclick="shareTo('whatsapp')">
          <span>💬</span> WhatsApp
        </button>

        <button class="share-opt facebook" onclick="shareTo('facebook')">
          <span>📘</span> Facebook
        </button>

        <button class="share-opt telegram" onclick="shareTo('telegram')">
          <span>✈️</span> Telegram
        </button>

        <button class="share-opt copy" id="copy-link-btn" onclick="copyProductLink()">
          <span>🔗</span> Copy Link
        </button>

        <button class="share-opt more" id="native-share-btn" onclick="nativeShare()">
          <span>📤</span> More apps
        </button>

      </div>

      <input id="share-link-box" class="share-link-box" readonly>

    </div>
  `;

  /* Tap dark background to close */

  modal.addEventListener("click", closeShareModal);

  document.body.appendChild(modal);
}

function shareProduct() {

  if (!currentProduct) {

    alert("Product not loaded yet, please try again.");

    return;
  }

  buildShareModal();

  const url =
    getProductShareUrl(currentProduct);

  document.getElementById("share-product-name").innerText =
    `${currentProduct.name} - ₹${currentProduct.price}`;

  document.getElementById("share-link-box").value = url;

  /* "More apps" only where the browser supports it */

  document.getElementById("native-share-btn").style.display =
    navigator.share ? "flex" : "none";

  document.getElementById("share-modal").classList.add("open");
}

function closeShareModal() {

  const modal =
    document.getElementById("share-modal");

  if (modal) modal.classList.remove("open");
}

/* Old name kept so older buttons still work */

function toggleShareMenu(show) {

  if (show) shareProduct();

  else closeShareModal();
}

function shareTo(platform) {

  if (!currentProduct) return;

  const url =
    getProductShareUrl(currentProduct);

  const text =
    getShareText();

  const links = {

    whatsapp:
      (isMobile()
        ? "whatsapp://send?text="
        : "https://wa.me/?text=") +
      encodeURIComponent(text + url),

    facebook:
      "https://www.facebook.com/sharer/sharer.php?u=" +
      encodeURIComponent(url),

    telegram:
      "https://t.me/share/url?url=" +
      encodeURIComponent(url) +
      "&text=" +
      encodeURIComponent(text)
  };

  if (!links[platform]) return;

  closeShareModal();

  openShareLink(links[platform]);

  /* If WhatsApp app is not installed, fall back to wa.me */

  if (platform === "whatsapp" && isMobile()) {

    setTimeout(() => {

      if (!document.hidden) {

        window.location.href =
          "https://wa.me/?text=" +
          encodeURIComponent(text + url);
      }
    }, 1500);
  }
}

async function nativeShare() {

  if (!currentProduct || !navigator.share) return;

  try {

    await navigator.share({
      title: currentProduct.name,
      text: getShareText(),
      url: getProductShareUrl(currentProduct)
    });

    closeShareModal();

  } catch (e) {

    /* User cancelled - keep panel open */
  }
}

async function copyProductLink() {

  if (!currentProduct) return;

  const url =
    getProductShareUrl(currentProduct);

  let copied = false;

  try {

    await navigator.clipboard.writeText(url);

    copied = true;

  } catch (e) {

    const box =
      document.getElementById("share-link-box");

    if (box) {

      box.focus();

      box.select();

      copied = document.execCommand("copy");
    }
  }

  const btn =
    document.getElementById("copy-link-btn");

  if (btn) {

    btn.innerHTML = copied
      ? "<span>✅</span> Link Copied"
      : "<span>👇</span> Copy from box";

    setTimeout(() => {
      btn.innerHTML = "<span>🔗</span> Copy Link";
    }, 2000);
  }
}

/* Close with Esc key */

document.addEventListener("keydown", e => {

  if (e.key === "Escape") closeShareModal();
});

/* ================= LOAD PRODUCT DETAILS ================= */

function loadProductDetails() {

  const container =
    document.getElementById(
      "product-details"
    );

  if (!container) return;

  /* 1st: product from the link (works for shared links)
     2nd: last product opened on this phone */

  let product =
    getProductFromUrl();

  if (!product) {

    try {

      product =
        JSON.parse(
          localStorage.getItem("selectedProduct")
        );

    } catch (e) {

      product = null;
    }
  }

  /* Once sheet data is loaded, use the latest
     price & image from the Google Sheet */

  if (product && Object.keys(categoryData).length) {

    const live =
      getAllProducts().find(
        p =>
          p.name.trim().toLowerCase() ===
          product.name.trim().toLowerCase()
      );

    if (live) {

      product.price = live.price;

      product.img = live.img;
    }
  }

  if (!product) {

    container.innerHTML = `

      <div class="section">

        <h2>
          Product not found
        </h2>

      </div>
    `;

    return;
  }

  currentProduct = product;

  document.title =
    product.name + " - Thaj Store";

  const safeName =
    product.name.replace(/'/g, "\\'");

  container.innerHTML = `

    <button
      class="back-btn product-back-btn"
      onclick="goBackFromProduct()"
    >
      ⬅ Back
    </button>

    <div class="product-details-container">

      <div class="product-details-image">

        <img referrerpolicy="no-referrer"
          src="${product.img}"
          alt="${product.name}"
          onerror="this.onerror=null; this.src=NO_IMAGE"
        >

      </div>

      <div class="product-details-info">

        <h1>
          ${product.name}
        </h1>

        <div class="product-price">
          ₹${product.price}
        </div>

        <div class="product-category">

          Category:
          ${product.category}

          <br><br>

          Subcategory:
          ${product.subcategory}

        </div>

        <div class="product-description">

          Handmade with love by Thaj Store.

          Fresh and high-quality items available
          for fast delivery.

        </div>

        <div class="details-buttons">

          <button
            class="details-btn cart-btn"
            onclick="addToCart(
              '${safeName}',
              ${product.price},
              '${product.img}'
            )"
          >
            Add To Cart
          </button>

          <button
            class="details-btn buy-btn"
            onclick="buyNowSingleProduct(
              '${safeName}',
              ${product.price},
              '${product.img}'
            )"
          >
            Buy Now
          </button>

          <!-- SHARE -->

          <button
            class="details-btn share-btn"
            onclick="shareProduct()"
          >
            📤 Share
          </button>

        </div>

      </div>

    </div>
  `;
}

/* ================= PRODUCT PAGE: BACK ================= */

function goBackFromProduct() {

  /* Came from our own site -> go back to that exact list */

  let fromOurSite = false;

  try {

    fromOurSite =
      document.referrer &&
      new URL(document.referrer).origin === location.origin;

  } catch (e) {}

  if (fromOurSite && history.length > 1) {

    history.back();

    return;
  }

  /* Opened from a shared link -> open home at the right category */

  const sub =
    (currentProduct?.subcategory || "")
      .toLowerCase()
      .replace(/\s+/g, "");

  const group =
    FLOWER_GROUPS.find(g =>
      g.key === sub ||
      g.name.toLowerCase().replace(/\s+/g, "") === sub ||
      g.match.includes(currentProduct?.subcategory?.toLowerCase())
    );

  location.href =
    "index.html" + (group ? "#" + group.key : "");
}

/* ================= BUY NOW SINGLE PRODUCT ================= */

function buyNowSingleProduct(name, price, img) {

  cart = [];

  cart.push({

    name,
    price,
    img,
    qty: 1
  });

  updateCart();

  window.location.href =
    "cart.html";
}



/* ================= RENDER SEARCH RESULTS ================= */

function renderSearchResults(products, container) {

  /* NO RESULTS */

  if (!products.length) {

    container.innerHTML = `

      <div class="search-empty">

        No products found

      </div>

    `;

    container.style.display = "block";

    return;
  }

  let html = "";

  products.forEach(product => {

    const safeName =
      product.name.replace(/'/g, "\\'");

    html += `

      <div class="search-item">

        <img referrerpolicy="no-referrer"
          src="${product.img}"
          alt="${product.name}"
          onerror="this.onerror=null; this.src=NO_IMAGE"
        >

        <div class="search-info">

          <h4>
            ${product.name}
          </h4>

          <p>
            ₹${product.price}
          </p>

          <small>
            ${product.subcategory}
          </small>

        </div>

        <button
          class="search-add-btn"
          onclick="addToCart(
            '${safeName}',
            ${product.price},
            '${product.img}'
          )"
        >
          ➕
        </button>

      </div>
    `;
  });

  container.innerHTML = html;

  container.style.display = "block";
}



/* ================= FOUNDERS SLIDER ================= */

/* ================= FOUNDERS SLIDER ================= */

let currentSlide = 0;

function nextSlide() {

  const slides =
    document.querySelectorAll(".slide");

  if (slides.length === 0) return;

  /* REMOVE OLD CLASSES */

  slides.forEach((slide) => {

    slide.classList.remove("active", "exit");

  });

  /* CURRENT SLIDE EXIT */

  slides[currentSlide].classList.add("exit");

  /* NEXT SLIDE */

  currentSlide =
    (currentSlide + 1) % slides.length;

  /* SHOW NEXT */

  slides[currentSlide].classList.add("active");
}

/* ================= INITIALIZE ================= */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    const slides =
      document.querySelectorAll(".slide");

    if (slides.length > 0) {

      slides[0].classList.add("active");

      /* AUTO SLIDE */

      setInterval(nextSlide, 3000);
    }
  }
);



/* ================= START ================= */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    /* REMOVE AUTO LOGIN POPUP */

    // checkUserLogin();

    updateCart();

    renderCartPage();

    /* Home page: show banner instantly */

    renderBanners();

    /* Product page: show instantly from the link */

    loadProductDetails();

    fetchSheetData();
  }
);