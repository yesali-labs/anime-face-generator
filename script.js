alert("JS connected bro 🔥");

const uploadBtn = document.getElementById("uploadBtn");
const uploadInput = document.getElementById("uploadInput");
const beforeImg = document.getElementById("beforeImg");
const afterImg = document.getElementById("afterImg");
const loader = document.getElementById("loader");
const downloadBtn = document.getElementById("downloadBtn");
const shareBtn = document.getElementById("shareBtn");

let imageURL = "";

uploadBtn.addEventListener("click", () => uploadInput.click());

uploadInput.addEventListener("change", () => {
  const file = uploadInput.files[0];
  if (!file || !file.type.startsWith("image/")) {
    alert("Please upload an image only 😅");
    return;
  }

  imageURL = URL.createObjectURL(file);

  beforeImg.src = imageURL;
  loader.style.display = "block";

  setTimeout(() => {
    afterImg.src = imageURL;
    loader.style.display = "none";
    downloadBtn.style.display = "inline-block";
  }, 2500);
});

// Download Button
downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = afterImg.src;
  link.download = "anime-face.png";
  link.click();
});

// Share Button (Mobile)
shareBtn.addEventListener("click", () => {
  if (navigator.share) {
    navigator.share({
      title: "AI Anime Face Generator",
      text: "Check this AI Anime Face Generator 🔥",
      url: window.location.href
    });
  } else {
    alert("Sharing not supported on this device 😅");
  }
});