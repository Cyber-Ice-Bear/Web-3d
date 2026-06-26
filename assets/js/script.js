const hero3d = document.getElementById("hero3d");
const heroBox = document.querySelector(".hero-box");

hero3d.addEventListener("mousemove", (e) => {
  const rect = hero3d.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateY = ((x - centerX) / centerX) * 10;
  const rotateX = ((centerY - y) / centerY) * 10;

  heroBox.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

hero3d.addEventListener("mouseleave", () => {
  heroBox.style.transform = `rotateX(0deg) rotateY(0deg)`;
});