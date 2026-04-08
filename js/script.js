const images = [
  "./assets/img1.png",
  "./assets/img2.png",
  "./assets/img3.png",
  "./assets/img4.png",
  "./assets/img5.png",
  "./assets/img6.png",

];

let currentIndex = 0;

const modal = document.getElementById("modal");
const modalImage = document.getElementById("modalImage");
const thumbnails = document.getElementById("thumbnails");

// open
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    currentIndex = parseInt(item.dataset.index);
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    updateImage();
    renderThumbs();
  });
});

// close
document.getElementById("closeModal").onclick = () => {
  modal.classList.add("hidden");
};

// next
document.getElementById("nextBtn").onclick = () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
  renderThumbs();
};

// prev
document.getElementById("prevBtn").onclick = () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
  renderThumbs();
};

function updateImage() {
  modalImage.src = images[currentIndex];
}

function renderThumbs() {
  thumbnails.innerHTML = "";

  images.forEach((img, index) => {
    const el = document.createElement("img");
    el.src = img;

    el.className = `w-[60px] h-[50px] object-cover cursor-pointer ${
      index === currentIndex ? "border-2 border-black opacity-50" : ""
    }`;

    el.onclick = () => {
      currentIndex = index;
      updateImage();
      renderThumbs();
    };

    thumbnails.appendChild(el);
  });
}