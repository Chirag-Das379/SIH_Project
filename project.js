const navItems = document.querySelectorAll('.navbar-center .nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', function () {
      // Remove active class from all items
      navItems.forEach(i => i.classList.remove('active'));
      // Add active class to clicked item
      this.classList.add('active');
    });
  });
  const navitems = document.querySelectorAll('.navbar-right .nav-item');
  navitems.forEach(item => {
    item.addEventListener('click', function () {
      // Remove active class from all items
      navitems.forEach(i => i.classList.remove('active'));
      // Add active class to clicked item
      this.classList.add('active');
    });
  });

// hero-section //
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.arrow-left');
const nextBtn = document.querySelector('.arrow-right');
let currentSlide = 0;

function showSlide(idx) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[idx].classList.add('active');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

setInterval(nextSlide, 5000); // Auto cycle every 5 seconds

showSlide(currentSlide);

// Select all sidebar buttons//
const sidebarBtns = document.querySelectorAll('.sidebar-btn-small');

// Add a click event to each button
const sidebarFrame = document.getElementById("sidebarFrame");
  const toggleBtn = document.getElementById("sidebarToggle");

  toggleBtn.addEventListener("click", () => {
    if (sidebarFrame.style.width === "0px") {
      sidebarFrame.style.width = "180px";
    } else {
      sidebarFrame.style.width = "0";
    }
  });
//Map-Section//
function initMap() {
  const map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 27.3389, lng: 88.6065 }, // Sikkim
    zoom: 8,
  });

  // Create the search box and link it to the UI element.
  const input = document.getElementById("map-search");
  const searchBox = new google.maps.places.SearchBox(input);

  // Bias the SearchBox results toward current map's viewport.
  map.addListener("bounds_changed", () => {
    searchBox.setBounds(map.getBounds());
  });

  let marker = null;
  searchBox.addListener("places_changed", () => {
    const places = searchBox.getPlaces();
    if (!places || places.length === 0) return;

    // Remove previous marker
    if(marker) marker.setMap(null);

    // For first place result, move map and place marker
    const place = places[0];
    if (!place.geometry) return;

    marker = new google.maps.Marker({
      map: map,
      position: place.geometry.location,
    });

    map.panTo(place.geometry.location);
    map.setZoom(12);
  });
}

//shoping-section//
// List of image file names used in transitions
const marketImages = [
  "Market1.png",
  "Market2.png",
  "Market3.png",
  "Market4.png"
];
let currentImage = 0;
const slider = document.getElementById('market-slider');

// Function to show the next image
function showNextImage() {
  currentImage = (currentImage + 1) % marketImages.length;
  slider.style.opacity = 0; // fade out
  setTimeout(() => {
    slider.src = marketImages[currentImage];
    slider.style.opacity = 1; // fade in
  }, 500);
}

// Change image every 2 seconds (2000ms)
setInterval(showNextImage, 2000);

// Sidebar//
  document.getElementById('sidebarToggle').addEventListener('click', function () {
    document.getElementById('slidebar').classList.toggle('visible');
     });
//
const listItems = document.querySelectorAll('.list-item');
listItems.forEach(item => {
  item.addEventListener('click', () => {
    // Remove active class from all items
    listItems.forEach(i => i.classList.remove('active', 'night', 'light'));

    // Add active class to clicked item
    item.classList.add('active');

    // Optional: Add theme class if needed
    if (sidebar.classList.contains('night')) {
      item.classList.add('night');
    } else if (sidebar.classList.contains('light')) {
      item.classList.add('light');
    }
  });
});
//
const dark = document.querySelector(".dark");
const night = document.querySelector(".night");
const light = document.querySelector(".light");
const sidebar = document.querySelector(".sidebar");
const activeListItem = document.querySelector(".list-item.active");

dark.addEventListener("click", () => {
  sidebar.className = "sidebar";
  activeListItem.className = "list-item active";
});

night.addEventListener("click", () => {
    sidebar.className = "sidebar night";
    activeListItem.className = "list-item night active";
});

light.addEventListener("click", () => {
    sidebar.className = "sidebar light";
    activeListItem.className = "list-item light active";
});

// const colors = document.querySelectorAll(".color-box");
// const sidebar = document.querySelector(".sidebar");
// const activeListItem = document.querySelector(".list-item.active");

// colors.forEach((color) => {
//   color.addEventListener("click", () => {
//     if (color.classList.contains("dark")) {
//       sidebar.style.backgroundColor = "#111827";
//       activeListItem.style.backgroundColor = "#374151";
//     } else if (color.classList.contains("night")) {
//       sidebar.style.backgroundColor = "#312e81";
//       activeListItem.style.backgroundColor = "#4338ca";
//     } else {
//       sidebar.style.backgroundColor = "#f3f4f6";
//       activeListItem.style.backgroundColor = "#d1d5db";
//     }
//   });
// });

// classList.add remove

//To begin your journey//
const items = document.querySelectorAll('.carousel-item');
let current = 2; // Start with the third item in center
function updateCarousel() {
  items.forEach((item, idx) => {
    const diff = idx - current;
    if (diff === 0) {
      // Center item
      item.style.opacity = '1';
      item.style.zIndex = '4';
      item.style.transform = `scale(1.05) translateX(0) rotateY(0deg)`;
    } else if (diff === -1) {
      // Left of center
      item.style.opacity = '0.9';
      item.style.zIndex = '3';
      item.style.transform = `scale(0.85) translateX(-180px) rotateY(15deg)`;
    } else if (diff === 1) {
      // Right of center
      item.style.opacity = '0.9';
      item.style.zIndex = '3';
      item.style.transform = `scale(0.85) translateX(180px) rotateY(-15deg)`;
    } else if (diff === -2) {
      // Far left
      item.style.opacity = '0.5';
      item.style.zIndex = '2';
      item.style.transform = `scale(0.7) translateX(-350px) rotateY(25deg)`;
    } else if (diff === 2) {
      // Far right
      item.style.opacity = '0.5';
      item.style.zIndex = '2';
      item.style.transform = `scale(0.7) translateX(350px) rotateY(-25deg)`;
    } else {
      item.style.opacity = '0';
      item.style.zIndex = '1';
      item.style.transform = `scale(0.6) translateX(0) rotateY(0deg)`;
    }
  });
}

document.querySelector('.carousel-btn.prev').onclick = function() {
  current = (current - 1 + items.length) % items.length;
  updateCarousel();
};
document.querySelector('.carousel-btn.next').onclick = function() {
  current = (current + 1) % items.length;
  updateCarousel();
};

updateCarousel();

