const startBtn = document.getElementById("start-btn");
const messageInput = document.getElementById("message-input");
const videoMessage = document.getElementById("video-message");
const overlayPhoto = document.getElementById("overlay-photo");
const photoUpload = document.getElementById("photo-upload");
const photoPreview = document.getElementById("photo-preview");
const bgMusic = document.getElementById("bg-music");
const video = document.getElementById("bg-video");

let selectedPhoto = "assets/images/default.jpg";

// Preview uploaded image
photoUpload.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (evt) => {
      selectedPhoto = evt.target.result;
      photoPreview.src = selectedPhoto;
    };
    reader.readAsDataURL(file);
  }
});

// Start video after message
startBtn.addEventListener("click", () => {
  const msgText = messageInput.value.trim() || "Happy Raksha Bandhan";
  videoMessage.textContent = msgText;
  overlayPhoto.src = selectedPhoto;

  bgMusic.pause();
  document.getElementById("message-screen").style.display = "none";
  document.getElementById("video-screen").style.display = "block";

  video.play().catch(err => console.log("Video play error:", err));
});
