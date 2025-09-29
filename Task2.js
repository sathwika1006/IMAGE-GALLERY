const uploadBox = document.getElementById("uploadBox");
const fileInput = document.getElementById("fileInput");
const openBtn = document.getElementById("openBtn");
const gallery = document.getElementById("gallery");

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.getElementById("closeBtn");
const cropBtn = document.getElementById("cropBtn");
const rotateBtn = document.getElementById("rotateBtn");
const zoomInBtn = document.getElementById("zoomInBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const shareBtn = document.getElementById("shareBtn");

const modalShare = document.getElementById("modalShare");
const whatsappShare = document.getElementById("whatsappShare");
const emailShare = document.getElementById("emailShare");

let rotation = 0;
let zoom = 1;
let cropped = false;

// Upload triggers
uploadBox.addEventListener("click", () => fileInput.click());
openBtn.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", (e) => handleFiles(e.target.files));

// Drag & Drop
uploadBox.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploadBox.classList.add("dragover");
});
uploadBox.addEventListener("dragleave", () => {
  uploadBox.classList.remove("dragover");
});
uploadBox.addEventListener("drop", (e) => {
  e.preventDefault();
  uploadBox.classList.remove("dragover");
  handleFiles(e.dataTransfer.files);
});

function handleFiles(files) {
  for (let file of files) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement("img");
      img.src = e.target.result;
      img.classList.add("uploaded");

      img.addEventListener("click", () => {
        modal.classList.add("active");
        modalImg.src = img.src;
        rotation = 0;
        zoom = 1;
        cropped = false;
        modalImg.style.transform = "rotate(0deg) scale(1)";
        modalImg.style.objectFit = "contain";
        modalShare.style.display = "flex";
      });

      gallery.appendChild(img);
    };
    reader.readAsDataURL(file);
  }
}

closeBtn.addEventListener("click", () => {
  modal.classList.remove("active");
  modalShare.style.display = "none";
});

cropBtn.addEventListener("click", () => {
  cropped = !cropped;
  modalImg.style.objectFit = cropped ? "cover" : "contain";
});

rotateBtn.addEventListener("click", () => {
  rotation += 90;
  modalImg.style.transform = `rotate(${rotation}deg) scale(${zoom})`;
});

zoomInBtn.addEventListener("click", () => {
  zoom += 0.2;
  modalImg.style.transform = `rotate(${rotation}deg) scale(${zoom})`;
});

zoomOutBtn.addEventListener("click", () => {
  if (zoom > 0.4) {
    zoom -= 0.2;
    modalImg.style.transform = `rotate(${rotation}deg) scale(${zoom})`;
  }
});

shareBtn.addEventListener("click", () => {
  modalShare.style.display = modalShare.style.display === "flex" ? "none" : "flex";
});

whatsappShare.addEventListener("click", () => {
  const url = `https://wa.me/?text=${encodeURIComponent(modalImg.src)}`;
  window.open(url, "_blank");
});

emailShare.addEventListener("click", () => {
  const email = prompt("Enter recipient email:");
  if (email) {
    window.location.href = `mailto:${email}?subject=Shared Image&body=Check this image: ${modalImg.src}`;
  }
});