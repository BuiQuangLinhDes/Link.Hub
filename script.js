// Sửa danh sách này để thêm website của bạn. Thay url mẫu bằng đường dẫn thật.
const websites = [
  { name: "Link.POD", description: "Tra Cứu Hình Ảnh Đơn Hàng", category: "Đang Hoạt Động", icon: "🔍", color: "#7754bd", wash: "#f0eafd", url: "https://buiquanglinhdes.github.io/Link.POD/" },
  { name: "Link.Search", description: "Tìm Kiếm Dữ Liệu Và Khám Phá", category: "Đang Phát Triển", icon: "📑", color: "#d47b57", wash: "#fff0e9", url: "https://example.com" },
  { name: "Link.Flow", description: "Quy Trình Tự Động Hoá", category: "Đang Phát Triển", icon: "🤖", color: "#4d9c88", wash: "#e8f6f1", url: "https://linkflow-0.ai.studio" },
  { name: "Link.Finance", description: "Quản Lý Dư Nợ", category: "Đang Hoạt Động", icon: "💸", color: "#6685c4", wash: "#edf2ff", url: "https://buiquanglinhdes.github.io/Link.Finance/" }
];
const cards = document.querySelector("#cards");
const cardMarkup = websites.map((site, index) => `
  <a class="site-card" data-card-index="${index}" href="${site.url}" target="_blank" rel="noopener noreferrer" style="--i:${index};--accent:${site.color};--wash:${site.wash}" aria-label="Mở ${site.name} (tab mới)">
    <div class="card-top"><span class="site-icon" aria-hidden="true">${site.icon}</span><span class="arrow" aria-hidden="true">↗</span></div>
    <div class="card-copy"><span class="card-category">${site.category}</span><h3>${site.name}</h3><p>${site.description}</p><span class="card-visit">MỞ WEBSITE <b>↗</b></span></div>
  </a>`).join("");
cards.innerHTML = `<div class="cards-sequence">${cardMarkup}</div><div class="cards-sequence" aria-hidden="true">${cardMarkup.replaceAll('<a class="site-card"', '<a class="site-card" tabindex="-1"')}</div>`;
document.querySelector("#site-count").textContent = String(websites.length).padStart(2, "0");
document.querySelector("#year").textContent = new Date().getFullYear();

// Bốn đèn chỉ báo phát sáng theo card đang đi qua giữa dải.
const indicatorRail = document.querySelector("#card-indicators");
indicatorRail.innerHTML = websites.map((site, i) => `<button class="card-indicator" type="button" data-indicator-index="${i}" style="--indicator-color:${site.color}" aria-label="Hiện card ${site.name}" aria-pressed="false">${site.name}</button>`).join("");
const indicators = [...indicatorRail.querySelectorAll(".card-indicator")];
const marqueeViewport = document.querySelector(".cards-viewport");
const marqueeTrack = document.querySelector(".cards-track");
const allCards = [...cards.querySelectorAll(".site-card")];
let lastLitIndicator = -1;
let focusedCardIndex = -1;
let focusResumeTimer;
function resumeMarquee() {
  clearTimeout(focusResumeTimer);
  focusedCardIndex = -1;
  marqueeTrack.classList.remove("is-moving", "is-focused");
  marqueeTrack.style.removeProperty("--focus-x");
  indicators.forEach(item => item.setAttribute("aria-pressed", "false"));
}
indicators.forEach(button => button.addEventListener("click", () => {
  const index = Number(button.dataset.indicatorIndex);
  if (focusedCardIndex === index) {
    resumeMarquee();
    return;
  }
  clearTimeout(focusResumeTimer);
  focusedCardIndex = index;
  indicators.forEach(item => item.setAttribute("aria-pressed", String(Number(item.dataset.indicatorIndex) === index)));
  marqueeTrack.classList.remove("is-moving");
  marqueeTrack.classList.remove("is-focused");
  marqueeTrack.style.removeProperty("--focus-x");
  void marqueeTrack.offsetWidth;
  marqueeTrack.classList.add("is-focused");
  const target = cards.querySelector(`.cards-sequence:first-child [data-card-index="${index}"]`);
  requestAnimationFrame(() => {
    const view = marqueeViewport.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    const shift = view.left + view.width / 2 - (rect.left + rect.width / 2);
    marqueeTrack.classList.add("is-moving");
    marqueeTrack.style.setProperty("--focus-x", `${shift}px`);
  });
  focusResumeTimer = setTimeout(resumeMarquee, 5000);
}));
function updateCardIndicator() {
  const view = marqueeViewport.getBoundingClientRect();
  const center = view.left + view.width / 2;
  let closestCard = null;
  let closestDistance = Infinity;
  for (const card of allCards) {
    const rect = card.getBoundingClientRect();
    if (rect.right <= view.left || rect.left >= view.right) continue;
    const distance = Math.abs((rect.left + rect.right) / 2 - center);
    if (distance < closestDistance) { closestCard = card; closestDistance = distance; }
  }
  const activeIndex = closestCard ? Number(closestCard.dataset.cardIndex) : -1;
  if (activeIndex !== lastLitIndicator) {
    indicators.forEach((indicator, i) => indicator.classList.toggle("is-lit", i === activeIndex));
    lastLitIndicator = activeIndex;
  }
}
updateCardIndicator();
setInterval(updateCardIndicator, 100);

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
