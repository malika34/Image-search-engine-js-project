const apiKey = "aHp7LKbYPdHqDlMJeIQ9OGLlMI2RNBGpyce28nRu6agZ9bvUOylGtWik"; // Replace with your API key
const searchForm = document.getElementById("searchForm");
const searchBox = document.getElementById("searchBox");
const imageContainer = document.getElementById("imageContainer");
const showMoreBtn = document.getElementById("showMore");
const message = document.getElementById("message");

let query = "";
let page = 1;

async function getImages() {
  try {
    message.style.display = "none";
    const url = `https://api.pexels.com/v1/search?query=${query}&page=${page}&per_page=9`;

    const response = await fetch(url, {
      headers: { Authorization: apiKey },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch images");
    }

    const data = await response.json();

    if (page === 1) {
      imageContainer.innerHTML = "";
    }

    if (data.photos.length === 0) {
      message.style.display = "block";
      message.innerText = "⚠️ No images found. Try another keyword!";
      showMoreBtn.style.display = "none";
      return;
    }

    data.photos.forEach((photo) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
            <img src="${photo.src.medium}" alt="${photo.alt}">
            <p>📸 Photographer: ${photo.photographer}</p>
          `;
      imageContainer.appendChild(card);
    });

    showMoreBtn.style.display = data.photos.length > 0 ? "block" : "none";
  } catch (error) {
    console.error(error);
    message.style.display = "block";
    message.innerText = "❌ Something went wrong. Please try again later.";
  }
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  query = searchBox.value.trim();
  if (query === "") {
    message.style.display = "block";
    message.innerText = "⚠️ Please enter a search term!";
    return;
  }
  page = 1;
  getImages();
});

showMoreBtn.addEventListener("click", () => {
  page++;
  getImages();
});
