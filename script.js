// Sửa danh sách này để thêm website của bạn. Thay url mẫu bằng đường dẫn thật.
const websites = [
  { name: "Link.POD", description: "Tìm Kiếm Đơn Hàng Của BuiQuangLinhDes.", category: "Open", icon: "🔍", color: "#7754bd", wash: "#f0eafd", url: "https://buiquanglinhdes.github.io/Link.POD/" },
  { name: "Link.Search", description: "Tổng Hợp Data và Quản Lý Dữ Liệu", category: "Đang Phát Triển", icon: "📑", color: "#d47b57", wash: "#fff0e9", url: "https://example.com" },
  { name: "Link.Flow", description: "Quy Trình Tự Động Hoá", category: "Đang Phát Triển", icon: "🤖", color: "#4d9c88", wash: "#e8f6f1", url: "https://example.com" },
  { name: "Link.Finance", description: "Quản Lý Tài Chính", category: "Đang Phát Triển", icon: "💸", color: "#6685c4", wash: "#edf2ff", url: "https://example.com" }
];
const cards = document.querySelector("#cards");
cards.innerHTML = websites.map((site, index) => `
  <a class="site-card" href="${site.url}" target="_blank" rel="noopener noreferrer" style="--i:${index};--accent:${site.color};--wash:${site.wash}" aria-label="Mở ${site.name} (tab mới)">
    <div class="card-top"><span class="site-icon" aria-hidden="true">${site.icon}</span><span class="arrow" aria-hidden="true">↗</span></div>
    <div class="card-copy"><h3>${site.name}</h3><p>${site.description}</p><span class="card-category">${site.category}</span></div>
  </a>`).join("");
document.querySelector("#site-count").textContent = String(websites.length).padStart(2, "0");
document.querySelector("#year").textContent = new Date().getFullYear();

// Carousel nội dung trong banner chào mừng.
const slides = [...document.querySelectorAll(".hero-slide")];
const dots = document.querySelector(".hero-dots");
let activeSlide = 0;
let carouselTimer;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
dots.innerHTML = slides.map((_, i) => `<button class="hero-dot" role="tab" aria-label="Nội dung ${i + 1}" aria-selected="${i === 0}" data-index="${i}"></button>`).join("");
const dotButtons = [...dots.querySelectorAll(".hero-dot")];
function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const active = i === activeSlide;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));
  });
  dotButtons.forEach((dot, i) => dot.setAttribute("aria-selected", String(i === activeSlide)));
}
function startCarousel() {
  clearInterval(carouselTimer);
  if (!reduceMotion.matches) carouselTimer = setInterval(() => showSlide(activeSlide + 1), 6500);
}
document.querySelector("#hero-prev").addEventListener("click", () => { showSlide(activeSlide - 1); startCarousel(); });
document.querySelector("#hero-next").addEventListener("click", () => { showSlide(activeSlide + 1); startCarousel(); });
dotButtons.forEach(dot => dot.addEventListener("click", () => { showSlide(Number(dot.dataset.index)); startCarousel(); }));
document.querySelector(".hero").addEventListener("mouseenter", () => clearInterval(carouselTimer));
document.querySelector(".hero").addEventListener("mouseleave", startCarousel);
document.addEventListener("visibilitychange", () => document.hidden ? clearInterval(carouselTimer) : startCarousel());
reduceMotion.addEventListener?.("change", startCarousel);
startCarousel();
