// banner.js
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    alert(`Searching for: ${query}`);
  } else {
    alert("Please enter something to search!");
  }
});

// Typing animation effect
const highlightText = document.querySelector("h2 span.text-[#20B486]");
let text = "5000+";
let i = 0;
highlightText.textContent = "";

function typeText() {
  if (i < text.length) {
    highlightText.textContent += text.charAt(i);
    i++;
    setTimeout(typeText, 150);
  }
}
typeText();
