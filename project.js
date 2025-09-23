const navItems = document.querySelectorAll('.navbar-right .nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', function () {
      // Remove active class from all items
      navItems.forEach(i => i.classList.remove('active'));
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
sidebarBtns.forEach(btn => {
  btn.addEventListener('click', function() {
    // Match by button title and trigger any custom actions
    switch (btn.title) {
      case "Home":
        // Logic for Home button
        alert('Home button clicked');
        break;
      case "AI":
        // Logic for AI button
        alert('AI button clicked');
        break;
      case "Maps":
        // Logic for Maps button
        alert('Maps button clicked');
        break;
      case "Translator":
        // Logic for Translator button
        alert('Translator button clicked');
        break;
      case "Tourist-Help":
        // Logic for Tourist-Help button
        alert('Tourist-Help button clicked');
        break;
      case "Emergency":
        // Logic for Emergency button
        alert('Emergency button clicked');
        break;
      default:
        alert('Button clicked: ' + btn.title);
    }
  });
});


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

