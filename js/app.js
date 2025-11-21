// =========================
// Gallery Data (People removed)
// =========================

const images = [
  {src: "images/nature1.jpg", cat: "Nature", title: "Forest"},
  {src: "images/nature2.jpg", cat: "Nature", title: "Lake"},
  {src: "images/city1.jpg", cat: "City", title: "Cityscape"},
  {src: "images/city2.jpg", cat: "City", title: "Night Lights"},
  {src: "images/animal1.jpg", cat: "Animals", title: "Tiger"},
  {src: "images/animal2.jpg", cat: "Animals", title: "Bird"} // Make sure this file exists
];

// =========================
// Dynamic Categories
// =========================

const categories = ["All", ...new Set(images.map(i => i.cat))];

const catNav = document.getElementById("catNav");
const gallery = document.getElementById("gallery");

// =========================
// Create Category Buttons
// =========================

categories.forEach((cat, index) => {
  const btn = document.createElement("button");
  btn.textContent = cat;

  if (index === 0) btn.classList.add("active");

  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-nav button")
      .forEach(b => b.classList.remove("active"));

    btn.classList.add("active");
    loadImages(cat);
  });

  catNav.appendChild(btn);
});

// =========================
// Load Images Based on Filter
// =========================

function loadImages(category = "All") {
  gallery.innerHTML = "";

  const filtered = category === "All"
    ? images
    : images.filter(img => img.cat === category);

  filtered.forEach(img => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${img.src}" alt="${img.title}">
      <div class="meta">
        <strong>${img.title}</strong><br>
        <small>${img.cat}</small>
      </div>
    `;

    gallery.appendChild(card);
  });
}

// =========================
// Initial Page Load
// =========================
loadImages();
