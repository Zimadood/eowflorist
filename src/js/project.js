// Hamburger and Click outside nav to close variables
const menuIcon = document.querySelector('.hamburger-menu');
const navbar = document.querySelector('.sidebar');
const navContent = document.querySelector('.nav-content');
const body = document.querySelector('body');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('change');
    navContent.classList.toggle('change');
    console.log('clicked');
});

body.addEventListener('click', (event) => {
    if (!navbar.contains(event.target) && !navContent.contains(event.target)) {
        navbar.classList.remove('change');
        navContent.classList.remove('change');
    }
});

/**
 * Event listener for the scroll event.
 * Changes the opacity of the hamburger element based on the scroll position.
 * @param {Event} event - The scroll event object.
 */
window.addEventListener('scroll', function() {
    var hamburger = document.querySelector('.hamburger');
    if (window.scrollY > 0) {
        hamburger.style.transition = 'opacity 0.15s';
        hamburger.style.opacity = '0';
    } else {
        hamburger.style.transition = 'opacity 0.15s';
        hamburger.style.opacity = '1';
    }

    clearTimeout(hamburger.fadeTimeout);
    hamburger.fadeTimeout = setTimeout(function() {
        hamburger.style.transition = 'opacity 0.15s';
        hamburger.style.opacity = '1';
    }, 500);

    console.log(window.scrollY);
});

// slider variables
let current = 1;
let playPauseBool = true;
let interval = null;
const SLIDE_INTERVAL_MS = 5000;

const changeSlides = () => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  if (current > slides.length) { current = 1; }
  else if (current < 1) { current = slides.length; }
  slides.forEach((slide, index) => {
    slide.style.opacity = (index + 1 === current) ? "1" : "0";
  });
  // changeSlides only ever paints the slides now — no timer logic in here
};

const startAutoplay = () => {
  clearInterval(interval);
  interval = setInterval(() => {
    current++;
    changeSlides();
  }, SLIDE_INTERVAL_MS);
};

const stopAutoplay = () => {
  clearInterval(interval);
  interval = null;
};

// Hides the manual arrows while autoplay is running, shows them again when paused
const arrowVisibility = () => {
  document.querySelector('.left-arrow').classList.toggle('arrows-visibility', !playPauseBool);
  document.querySelector('.right-arrow').classList.toggle('arrows-visibility', !playPauseBool);
};

// Swaps the play/pause button's icon to match the current state
const changePlayPause = () => {
  const icon = document.querySelector('.play-pause i');
  icon.classList.toggle('fa-play', playPauseBool);
  icon.classList.toggle('fa-pause', !playPauseBool);
};

const playPause = () => {
  playPauseBool = !playPauseBool;
  arrowVisibility();
  changePlayPause();
  if (!playPauseBool) { startAutoplay(); } else { stopAutoplay(); }
};

document.querySelector(".left-arrow").addEventListener("click", () => {
  if (!playPauseBool) { playPause(); } // pauses autoplay on manual nav, same as before
  current--;
  changeSlides();
});

document.querySelector(".right-arrow").addEventListener("click", () => {
  if (!playPauseBool) { playPause(); }
  current++;
  changeSlides();
});

document.querySelector(".play-pause").addEventListener("click", () => { playPause(); });

changeSlides();
playPause();

// slide Theme shimmer

// Function to add shimmer effect THE BEST SO FAR BUT NOT PERPETUAL
function addShimmer() {
    this.classList.add('shimmer');
    this.removeEventListener('mouseover', addShimmer);
    setTimeout(() => {
        this.classList.add('hide-shimmer');
        this.classList.remove('shimmer');
        this.addEventListener('mouseover', addShimmer);
    }, 1800);
}

// Function to add mouseover event listener to a slide
function addShimmerEffectToSlide(slide) {
    slide.addEventListener('mouseover', addShimmer);
}

// Add mouseover event listener to existing slides
let slides = document.querySelectorAll('.slide-theme');
slides.forEach(addShimmerEffectToSlide);

// Section-3-Gallery Slider and Lightbox feature
document.addEventListener("DOMContentLoaded", function() {
  class Carousel {
    constructor(category, imageCount) {
      this.category = category;
      this.imageCount = imageCount;
      this.currentImageIndex = 1;
      this.container = document.querySelector(`.carousel-images.${category}-images`);
      this.layers = this.container.querySelectorAll('.carousel-layer');
      this.activeLayer = 0;
      this.intervalId = null;

      // console.log(`Initializing carousel for category: ${category}`);
      this.init();
    }

    imageUrl(index) {
      return `url('img/gallery/${this.category}/480x300/${index}-thumb.jpg')`;
    }

    init() {
      this.showNextSlide();
      this.startSlider();
      this.addEventListeners();
    }

    crossfadeTo(index) {
      const outgoing = this.layers[this.activeLayer];
      const nextLayerIndex = 1 - this.activeLayer;
      const incoming = this.layers[nextLayerIndex];

      incoming.style.backgroundImage = this.imageUrl(index);
      incoming.classList.add('is-active');
      outgoing.classList.remove('is-active');
      this.activeLayer = nextLayerIndex;
    }

    showNextSlide() {
      // console.log(`Showing next slide for category: ${this.category}, image index: ${this.currentImageIndex}`);
      this.crossfadeTo(this.currentImageIndex);
      this.currentImageIndex = (this.currentImageIndex % this.imageCount) + 1;
    }

    showPreviousSlide() {
      // console.log(`Showing previous slide for category: ${this.category}, image index: ${this.currentImageIndex}`);
      this.currentImageIndex = (this.currentImageIndex - 2 + this.imageCount) % this.imageCount + 1;
      this.crossfadeTo(this.currentImageIndex);
    }

    startSlider() {
      // console.log(`Starting slider for category: ${this.category}`);
      this.intervalId = setInterval(() => this.showNextSlide(), 3000); // Change image every 3 seconds
    }

    stopSlider() {
      // console.log(`Stopping slider for category: ${this.category}`);
      clearInterval(this.intervalId);
    }

    addEventListeners() {
      document.querySelector(`.arrow.previous[data-category="${this.category}"]`).addEventListener('click', () => {
        this.stopSlider();
        this.showPreviousSlide();
        this.startSlider();
      });

      document.querySelector(`.arrow.next[data-category="${this.category}"]`).addEventListener('click', () => {
        this.stopSlider();
        this.showNextSlide();
        this.startSlider();
      });
    }
  }

  const carousels = [
    { category: "bouquets", imageCount: 7 },
    { category: "weddings", imageCount: 7 },
    { category: "arrangements", imageCount: 7 },
    { category: "sympathy", imageCount: 7 }
  ];

  carousels.forEach(carousel => new Carousel(carousel.category, carousel.imageCount));
});