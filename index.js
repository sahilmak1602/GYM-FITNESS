// ========================================
// 💪 GETFIT'S GYM WEBSITE JAVASCRIPT PACK
// ========================================

// 🟢 1️⃣ Highlight Active Navbar Link
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav ul li a");
  links.forEach(link => {
    if (link.href === window.location.href) link.classList.add("active");
  });
});

// 🟢 2️⃣ Sticky Navbar on Scroll
const navbar = document.querySelector("nav");
if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("sticky", window.scrollY > 100);
  });
}

// 🟢 3️⃣ Smooth Scrolling for Internal Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 70, behavior: "smooth" });
    }
  });
});

// 🟢 4️⃣ Scroll Reveal Animation
function revealOnScroll() {
  document.querySelectorAll(".reveal").forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) el.classList.add("active");
    else el.classList.remove("active");
  });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// 🟢 5️⃣ Back-to-Top Button
const backToTop = document.createElement("button");
backToTop.id = "backToTop";
backToTop.textContent = "⬆";
Object.assign(backToTop.style, {
  position: "fixed",
  bottom: "30px",
  right: "30px",
  background: "rgb(63,255,63)",
  border: "none",
  borderRadius: "50%",
  padding: "12px",
  cursor: "pointer",
  fontSize: "20px",
  display: "none",
  zIndex: "999",
});
document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 400 ? "block" : "none";
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 🟢 6️⃣ Login/Signup Toggle
const loginLink = document.getElementById("login-link");
const signupLink = document.getElementById("signup-link");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

if (loginLink && signupLink && loginForm && signupForm) {
  loginLink.onclick = e => {
    e.preventDefault();
    loginForm.style.display = "block";
    signupForm.style.display = "none";
  };
  signupLink.onclick = e => {
    e.preventDefault();
    signupForm.style.display = "block";
    loginForm.style.display = "none";
  };
}

// 🟢 7️⃣ Real-Time Clock
const clock = document.createElement("div");
clock.id = "clock";
Object.assign(clock.style, {
  position: "fixed",
  bottom: "10px",
  left: "10px",
  color: "rgb(63,255,63)",
  fontWeight: "bold",
  fontSize: "16px",
});
document.body.appendChild(clock);
setInterval(() => {
  clock.textContent = new Date().toLocaleTimeString();
}, 1000);

// 🟢 8️⃣ Welcome Notification
window.addEventListener("load", () => {
  const div = document.createElement("div");
  div.textContent = "🏋️ Welcome to GetFit’s Gym!";
  Object.assign(div.style, {
    position: "fixed",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "rgb(63,255,63)",
    color: "black",
    padding: "10px 20px",
    borderRadius: "10px",
    fontWeight: "bold",
    zIndex: "9999",
    opacity: "0",
    transition: "opacity 0.5s",
  });
  document.body.appendChild(div);
  setTimeout(() => (div.style.opacity = "1"), 100);
  setTimeout(() => (div.style.opacity = "0"), 3000);
});

// 🟢 9️⃣ Motivational Quotes Rotator
const quotes = [
  "No pain, no gain!",
  "Your body can stand almost anything. It’s your mind you have to convince.",
  "Push harder than yesterday if you want a different tomorrow.",
  "Don’t stop until you’re proud.",
  "Discipline beats motivation!"
];
const quoteBox = document.createElement("div");
quoteBox.id = "quoteBox";
Object.assign(quoteBox.style, {
  position: "fixed",
  bottom: "70px",
  right: "20px",
  background: "black",
  color: "rgb(63,255,63)",
  padding: "10px 20px",
  borderRadius: "10px",
  fontSize: "14px",
});
document.body.appendChild(quoteBox);

function randomQuote() {
  quoteBox.textContent = quotes[Math.floor(Math.random() * quotes.length)];
}
randomQuote();
setInterval(randomQuote, 7000);

// 🟢 🔟 Dark / Light Mode Toggle
const themeToggle = document.createElement("button");
themeToggle.id = "themeToggle";
themeToggle.innerHTML = "🌙";
Object.assign(themeToggle.style, {
  position: "fixed",
  top: "20px",
  right: "30px",
  background: "black",
  color: "white",
  border: "2px solid rgb(63,255,63)",
  borderRadius: "10px",
  padding: "6px 10px",
  cursor: "pointer",
});
document.body.appendChild(themeToggle);
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    document.body.style.background = "#111";
    document.body.style.color = "white";
    themeToggle.textContent = "☀️";
  } else {
    document.body.style.background = "white";
    document.body.style.color = "black";
    themeToggle.textContent = "🌙";
  }
});

// 🟢 11️⃣ BMI Calculator (in any page with id="bmiForm")
const bmiForm = document.getElementById("bmiForm");
if (bmiForm) {
  bmiForm.addEventListener("submit", e => {
    e.preventDefault();
    const height = parseFloat(document.getElementById("height").value) / 100;
    const weight = parseFloat(document.getElementById("weight").value);
    const result = document.getElementById("bmiResult");
    if (!height || !weight) {
      result.textContent = "⚠️ Enter valid height and weight.";
      return;
    }
    const bmi = (weight / (height * height)).toFixed(2);
    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal";
    else if (bmi < 30) category = "Overweight";
    else category = "Obese";
    result.textContent = `Your BMI: ${bmi} (${category})`;
  });
}

// 🟢 12️⃣ Testimonial Slider
let tIndex = 0;
const testimonials = document.querySelectorAll(".testimonial");
function rotateTestimonials() {
  testimonials.forEach(t => t.classList.remove("active"));
  if (testimonials.length) {
    testimonials[tIndex].classList.add("active");
    tIndex = (tIndex + 1) % testimonials.length;
  }
}
setInterval(rotateTestimonials, 5000);
rotateTestimonials();

// 🟢 13️⃣ Progress Bar Animation (e.g. for workout goals)
function progressAnimation() {
  document.querySelectorAll(".progress-bar").forEach(bar => {
    const width = bar.getAttribute("data-progress");
    bar.style.width = width + "%";
  });
}
window.addEventListener("scroll", progressAnimation);

// 🟢 14️⃣ Countdown Timer (for offers)
const countdown = document.getElementById("countdown");
if (countdown) {
  const targetDate = new Date("2025-12-31T23:59:59");
  setInterval(() => {
    const now = new Date();
    const diff = targetDate - now;
    if (diff <= 0) {
      countdown.textContent = "Offer expired!";
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    countdown.textContent = `${days}d ${hours}h ${mins}m ${secs}s left!`;
  }, 1000);
}

// 🟢 15️⃣ Calorie Counter
const calorieForm = document.getElementById("calorieForm");
if (calorieForm) {
  calorieForm.addEventListener("submit", e => {
    e.preventDefault();
    const weight = +document.getElementById("cWeight").value;
    const activity = +document.getElementById("activity").value;
    const calories = (weight * activity * 24).toFixed(0);
    document.getElementById("calorieResult").textContent = `Daily Need: ${calories} kcal`;
  });
}

// 🟢 16️⃣ Chatbot (Simple)
const chatBtn = document.createElement("button");
chatBtn.textContent = "💬 Chat";
chatBtn.id = "chatBtn";
Object.assign(chatBtn.style, {
  position: "fixed",
  bottom: "30px",
  left: "30px",
  background: "rgb(63,255,63)",
  borderRadius: "20px",
  border: "none",
  padding: "10px 20px",
  cursor: "pointer",
  zIndex: "1000",
});
document.body.appendChild(chatBtn);

chatBtn.addEventListener("click", () => {
  const reply = prompt("Hi! Ask me anything about fitness:");
  if (reply) alert("💡 Tip: Consistency is key. Keep going!");
});

// 🟢 17️⃣ Typing Text Animation
const typeText = document.querySelector(".typing-text");
if (typeText) {
  const words = ["Stronger", "Healthier", "Faster", "Better"];
  let i = 0, j = 0, current = "", isDeleting = false;

  function type() {
    current = words[i];
    typeText.textContent = current.substring(0, j);
    if (!isDeleting && j < current.length) j++;
    else if (isDeleting && j > 0) j--;
    else if (!isDeleting && j === current.length) {
      isDeleting = true;
      setTimeout(type, 1000);
      return;
    } else {
      isDeleting = false;
      i = (i + 1) % words.length;
    }
    setTimeout(type, isDeleting ? 80 : 120);
  }
  type();
}

// 🟢 18️⃣ Save Theme to Local Storage
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  document.body.style.background = "#111";
  document.body.style.color = "white";
}
themeToggle.addEventListener("click", () => {
  if (document.body.classList.contains("dark")) localStorage.setItem("theme", "dark");
  else localStorage.removeItem("theme");
});

// 🟢 19️⃣ Image Zoom on Click
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("click", () => {
    const zoom = document.createElement("div");
    zoom.style.position = "fixed";
    zoom.style.top = 0;
    zoom.style.left = 0;
    zoom.style.width = "100%";
    zoom.style.height = "100%";
    zoom.style.background = `rgba(0,0,0,0.9) url(${img.src}) center/contain no-repeat`;
    zoom.style.cursor = "zoom-out";
    zoom.style.zIndex = "10000";
    document.body.appendChild(zoom);
    zoom.onclick = () => zoom.remove();
  });
});

// 🟢 20️⃣ Random Background Color Button
const bgBtn = document.createElement("button");
bgBtn.textContent = "🎨 Change Background";
Object.assign(bgBtn.style, {
  position: "fixed",
  top: "70px",
  right: "30px",
  background: "rgb(63,255,63)",
  border: "none",
  borderRadius: "10px",
  padding: "6px 12px",
  cursor: "pointer"
});
document.body.appendChild(bgBtn);

bgBtn.onclick = () => {
  const colors = ["#0a0a0a", "#1b1b1b", "#202020", "#121212", "#262626"];
  document.body.style.background = colors[Math.floor(Math.random() * colors.length)];
};
