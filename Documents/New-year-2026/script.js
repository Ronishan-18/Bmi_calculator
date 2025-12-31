document.addEventListener("DOMContentLoaded", () => {
  const wishBtn = document.getElementById("wishBtn");
  const wishBox = document.getElementById("wishBox");
  const wishTitle = document.getElementById("wishTitle");
  const wishText = document.getElementById("wishText");
  const shareBtn = document.getElementById("shareBtn");
  const music = document.getElementById("bgMusic");

  /* 🧑 Tamil name prompt */
  let userName = prompt("🎉 உங்கள் பெயரை உள்ளிடுங்கள் 🎉");
  if (!userName || userName.trim() === "") userName = "நண்பரே";

  /* 🎵 Background music on first interaction */
  document.body.addEventListener("click", () => { music.play().catch(() => {}); }, { once: true });

  /* 🎉 Wish button */
  wishBtn.addEventListener("click", () => {
    wishTitle.innerHTML = `🎆 புத்தாண்டு வாழ்த்துகள் 2026, <span>${userName}</span> 🎆`;
    wishText.innerHTML = `
      இந்த ஆண்டு உங்கள் வாழ்க்கையில் மகிழ்ச்சியை<br>
      கொண்டு வரட்டும், உங்கள் கனவுகள் அனைத்தும்<br>
      நிறைவேறட்டும், வெற்றி, அமைதி எப்போதும் உங்களுடன் இருக்கட்டும்.
    `;
    wishBox.classList.remove("hidden");
    wishBtn.style.display = "none";
  });

  /* 📤 WhatsApp Share */
  shareBtn.addEventListener("click", () => {
    const text = `🎆 புத்தாண்டு வாழ்த்துகள் 2026, ${userName} 🎆\nஇந்த ஆண்டு உங்கள் வாழ்க்கையில் மகிழ்ச்சியும் வெற்றியும் நிரம்பட்டும்!`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  });

  /* ❄️ Snow */
  const snowContainer = document.getElementById("snow-container");
  setInterval(() => {
    const snow = document.createElement("div");
    snow.className = "snowflake";
    snow.textContent = "❄";
    snow.style.left = Math.random() * innerWidth + "px";
    snow.style.fontSize = Math.random() * 16 + 12 + "px";
    snow.style.animationDuration = Math.random() * 6 + 6 + "s";
    snowContainer.appendChild(snow);
    setTimeout(() => snow.remove(), 12000);
  }, 100);

  /* ✨ Sparkles */
  const sparkleContainer = document.getElementById("sparkle-container");
  setInterval(() => {
    const sp = document.createElement("div");
    sp.className = "sparkle";
    sp.style.left = Math.random() * innerWidth + "px";
    sparkleContainer.appendChild(sp);
    setTimeout(() => sp.remove(), 6000);
  }, 180);

  /* 🎆 Fireworks */
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");

  function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
  resize();
  window.addEventListener("resize", resize);

  function firework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.5;

    for (let i = 0; i < 45; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 2;
      ctx.beginPath();
      ctx.arc(
        x + Math.cos(angle) * speed * 12,
        y + Math.sin(angle) * speed * 12,
        2, 0, Math.PI * 2
      );
      ctx.fillStyle = `hsl(${Math.random() * 360},100%,60%)`;
      ctx.fill();
    }
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
  }

  setInterval(firework, 850);
});

