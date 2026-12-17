const photoInput = document.getElementById("photoInput");
const videoInput = document.getElementById("videoInput");

const canvas = document.getElementById("photoCanvas");
const ctx = canvas.getContext("2d");

const emptyPreview = document.getElementById("emptyPreview");

const photoCount = document.getElementById("photoCount");
const photoPosition = document.getElementById("photoPosition");

const photoThumbnails = document.getElementById("photoThumbnails");
const memoryGallery = document.getElementById("memoryGallery");
const videoGallery = document.getElementById("videoGallery");

const downloadPhoto = document.getElementById("downloadPhoto");
const previousPhoto = document.getElementById("previousPhoto");
const nextPhoto = document.getElementById("nextPhoto");

const studentName = document.getElementById("studentName");

// APPLICATION STATE

let photos = [];
let videos = [];
let currentPhotoIndex = 0;
let selectedFrame = "disco";

// CANVAS SETTINGS

const WIDTH = 1000;
const HEIGHT = 1000;

// UPLOAD PHOTOS

photoInput.addEventListener("change", (event) => {
  const files = Array.from(event.target.files);

  files.forEach((file) => {
    if (!file.type.startsWith("image/")) return;

    const imageURL = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      photos.push({
        file,
        image,
        url: imageURL,
        name: file.name,
      });

      updatePhotoInterface();
    };

    image.onerror = () => {
      URL.revokeObjectURL(imageURL);
      alert(`Unable to load ${file.name}`);
    };

    image.src = imageURL;
  });

  // Allows selecting the same file again.
  event.target.value = "";
});

// UPDATE PHOTO INTERFACE

function updatePhotoInterface() {
  photoCount.textContent = `${photos.length} photo(s) uploaded.`;

  if (photos.length > 0) {
    currentPhotoIndex = photos.length - 1;
  } else {
    currentPhotoIndex = 0;
  }

  renderThumbnails();
  renderMemoryGallery();
  renderPreview();
}

// RENDER THUMBNAILS

function renderThumbnails() {
  photoThumbnails.innerHTML = "";

  photos.forEach((photo, index) => {
    const thumbnail = document.createElement("button");

    thumbnail.className = `thumbnail ${index === currentPhotoIndex ? "active" : ""}`;

    const image = document.createElement("img");
    image.src = photo.url;
    image.alt = photo.name;

    thumbnail.appendChild(image);

    thumbnail.addEventListener("click", () => {
      currentPhotoIndex = index;
      renderPreview();
      renderThumbnails();
    });

    photoThumbnails.appendChild(thumbnail);
  });
}

// RENDER MEMORY GALLERY

function renderMemoryGallery() {
  memoryGallery.innerHTML = "";

  if (photos.length === 0) {
    const empty = document.createElement("div");
    empty.className = "gallery-empty";
    empty.innerHTML = "<span>✨</span><p>Your memories will appear here.</p>";

    memoryGallery.appendChild(empty);
    return;
  }

  photos.forEach((photo) => {
    const card = document.createElement("div");
    card.className = "gallery-card";

    const image = document.createElement("img");
    image.src = photo.url;
    image.alt = photo.name;

    const name = document.createElement("p");
    name.textContent = photo.name;

    card.appendChild(image);
    card.appendChild(name);

    memoryGallery.appendChild(card);
  });
}

// RENDER PREVIEW

function renderPreview() {
  if (photos.length === 0) {
    emptyPreview.style.display = "flex";
    downloadPhoto.disabled = true;

    photoPosition.textContent = "0 / 0";

    previousPhoto.disabled = true;
    nextPhoto.disabled = true;

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    return;
  }

  emptyPreview.style.display = "none";
  downloadPhoto.disabled = false;

  previousPhoto.disabled = currentPhotoIndex === 0;
  nextPhoto.disabled = currentPhotoIndex === photos.length - 1;

  photoPosition.textContent = `${currentPhotoIndex + 1} / ${photos.length}`;

  const photo = photos[currentPhotoIndex];

  drawPhoto(photo.image);
}

// DRAW IMAGE WITH COVER FIT

function drawPhoto(image) {
  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  // Background
  ctx.fillStyle = "#10091f";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Calculate image dimensions
  const scale = Math.max(WIDTH / image.width, HEIGHT / image.height);

  const imageWidth = image.width * scale;
  const imageHeight = image.height * scale;

  const x = (WIDTH - imageWidth) / 2;
  const y = (HEIGHT - imageHeight) / 2;

  // Draw image
  ctx.save();

  ctx.beginPath();
  ctx.rect(0, 0, WIDTH, HEIGHT);
  ctx.clip();

  ctx.drawImage(image, x, y, imageWidth, imageHeight);

  ctx.restore();

  // Apply selected frame
  drawFrame();

  // Add student name
  drawStudentName();
}

// FRAME DESIGNS

function drawFrame() {
  ctx.save();

  switch (selectedFrame) {
    case "disco":
      // Neon pink outer border
      ctx.strokeStyle = "#ff4fd8";
      ctx.lineWidth = 30;
      ctx.strokeRect(15, 15, 970, 970);

      // Cyan inner border
      ctx.strokeStyle = "#48eaff";
      ctx.lineWidth = 9;
      ctx.strokeRect(42, 42, 916, 916);

      // Disco decorations
      ctx.shadowColor = "#ff4fd8";
      ctx.shadowBlur = 25;
      ctx.fillStyle = "#ffe36e";
      ctx.font = "bold 55px Arial";
      ctx.fillText("✦", 65, 110);
      ctx.fillText("✦", 865, 110);
      ctx.fillText("✦", 65, 925);
      ctx.fillText("✦", 865, 925);

      break;

    case "neon":
      ctx.strokeStyle = "#48eaff";
      ctx.lineWidth = 25;
      ctx.shadowColor = "#48eaff";
      ctx.shadowBlur = 35;
      ctx.strokeRect(15, 15, 970, 970);

      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#ff4fd8";
      ctx.lineWidth = 7;
      ctx.strokeRect(55, 55, 890, 890);

      break;

    case "sunset":
      ctx.strokeStyle = "#ff7b56";
      ctx.lineWidth = 35;
      ctx.strokeRect(15, 15, 970, 970);

      ctx.strokeStyle = "#ffe36e";
      ctx.lineWidth = 12;
      ctx.strokeRect(50, 50, 900, 900);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 55px Arial";
      ctx.fillText("★", 70, 110);
      ctx.fillText("★", 860, 110);

      break;

    case "classic":
      ctx.fillStyle = "#f4e6c9";
      ctx.fillRect(0, 0, WIDTH, 45);
      ctx.fillRect(0, 0, 45, HEIGHT);
      ctx.fillRect(955, 0, 45, HEIGHT);
      ctx.fillRect(0, 955, WIDTH, 45);

      ctx.strokeStyle = "#a67c52";
      ctx.lineWidth = 8;
      ctx.strokeRect(45, 45, 910, 910);

      break;

    case "cyber":
      ctx.strokeStyle = "#a66bff";
      ctx.lineWidth = 20;
      ctx.setLineDash([35, 20]);
      ctx.strokeRect(15, 15, 970, 970);

      ctx.setLineDash([]);
      ctx.strokeStyle = "#48eaff";
      ctx.lineWidth = 7;
      ctx.strokeRect(50, 50, 900, 900);

      break;

    case "minimal":
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 12;
      ctx.strokeRect(20, 20, 960, 960);

      ctx.strokeStyle = "#ff4fd8";
      ctx.lineWidth = 4;
      ctx.strokeRect(43, 43, 914, 914);

      break;
  }

  ctx.restore();
}

// STUDENT NAME

function drawStudentName() {
  const name = studentName.value.trim();

  ctx.save();

  // Bottom text background
  ctx.fillStyle = "rgba(16, 9, 31, 0.8)";
  ctx.fillRect(100, 850, 800, 100);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.shadowColor = "#ff4fd8";
  ctx.shadowBlur = 15;

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 35px Arial";

  ctx.fillText(name || "GRADE 12 BANZON", 500, 885, 750);

  ctx.shadowBlur = 0;

  ctx.fillStyle = "#48eaff";
  ctx.font = "bold 18px Arial";

  ctx.fillText("RETRO DISCO NIGHT", 500, 925);

  ctx.restore();
}

// FRAME SELECTION

const frameButtons = document.querySelectorAll(".frame-option");

frameButtons.forEach((button) => {
  button.addEventListener("click", () => {
    frameButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    selectedFrame = button.dataset.frame;

    renderPreview();
  });
});

// NAME INPUT

studentName.addEventListener("input", () => {
  renderPreview();
});

// PREVIOUS PHOTO

previousPhoto.addEventListener("click", () => {
  if (currentPhotoIndex > 0) {
    currentPhotoIndex--;

    renderPreview();
    renderThumbnails();
  }
});

// NEXT PHOTO

nextPhoto.addEventListener("click", () => {
  if (currentPhotoIndex < photos.length - 1) {
    currentPhotoIndex++;

    renderPreview();
    renderThumbnails();
  }
});

// DOWNLOAD FRAMED PHOTO

downloadPhoto.addEventListener("click", () => {
  if (photos.length === 0) return;

  renderPreview();

  canvas.toBlob((blob) => {
    if (!blob) {
      alert("Unable to generate your framed photo.");
      return;
    }

    const downloadURL = URL.createObjectURL(blob);

    const link = document.createElement("a");

    const originalName = photos[currentPhotoIndex].name.replace(/\.[^/.]+$/, "").replace(/[^a-z0-9-_]/gi, "_");

    link.href = downloadURL;
    link.download = `${originalName}-retro-disco.png`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(downloadURL), 1000);
  }, "image/png");
});

// UPLOAD VIDEOS

videoInput.addEventListener("change", (event) => {
  const files = Array.from(event.target.files);

  files.forEach((file) => {
    if (!file.type.startsWith("video/")) return;

    const videoURL = URL.createObjectURL(file);

    videos.push({
      file,
      url: videoURL,
      name: file.name,
    });
  });

  renderVideos();

  event.target.value = "";
});

// RENDER VIDEO GALLERY

function renderVideos() {
  videoGallery.innerHTML = "";

  videos.forEach((video) => {
    const card = document.createElement("div");
    card.className = "video-card";

    const player = document.createElement("video");

    player.src = video.url;
    player.controls = true;
    player.preload = "metadata";

    const name = document.createElement("p");
    name.textContent = video.name;

    const download = document.createElement("a");

    download.href = video.url;
    download.download = video.name;
    download.textContent = "↓ Download Video";

    card.appendChild(player);
    card.appendChild(name);
    card.appendChild(download);

    videoGallery.appendChild(card);
  });
}

// INITIALIZE

renderPreview();
renderMemoryGallery();
