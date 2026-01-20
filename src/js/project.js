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
let current = 1,
    playPauseBool = true,
    interval;
const changeSlides = () => {
    const slideList = document.querySelectorAll(".slide");
    const slides = Array.from(slideList);

    if (current > slides.length) {
        current = 1;
    } else if (current < 1) {
        current = slides.length;
    }

    slides.forEach((slide, index) => {
        if (index + 1 === current) {
            slide.style.opacity = "1";
        } else {
            slide.style.opacity = "0";
        }
    });

    // Add delay before the next slide change
    if (!playPauseBool) {
        clearInterval(interval);
        interval = setInterval(() => {
            current++;
            changeSlides();
        }, 8000); // 5 seconds delay
    } else {
        clearInterval(interval);
    }
};

const arrowVisibility = () => {
    const arrows = document.querySelectorAll(".control");
    Array.from(arrows).forEach(arrow => {
        if (!playPauseBool) {
            arrow.classList.add("arrows-visibility");
        } else {
            arrow.classList.remove("arrows-visibility");
        }
    });
};

const changePlayPause = () => {
    const i = document.querySelector(".play-pause i");
    const cls = i.classList[1];
    if (cls === "fa-play") {
        i.classList.remove("fa-play");
        i.classList.add("fa-pause");
    } else {
        i.classList.remove("fa-pause");
        i.classList.add("fa-play");
    }
};

const playPause = () => {
    playPauseBool = !playPauseBool;
    arrowVisibility();
    changePlayPause();

    if (!playPauseBool) {
        interval = setInterval(() => {
            current++;
            changeSlides();
        }, 5000);
    } else {
        clearInterval(interval);
    }
};

document.querySelector(".left-arrow").addEventListener("click", () => {
    if (!playPauseBool) {
        playPause();
    }
    current--;
    changeSlides();
});

document.querySelector(".right-arrow").addEventListener("click", () => {
    if (!playPauseBool) {
        playPause();
    }
    current++;
    changeSlides();
});

document.querySelector(".play-pause").addEventListener("click", () => {
    playPause();
});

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
      this.slides = document.querySelector(`.carousel-images.${category}-images`);
      this.intervalId = null;

      // console.log(`Initializing carousel for category: ${category}`);
      this.init();
    }

    init() {
      this.showNextSlide();
      this.startSlider();
      this.addEventListeners();
    }

    showNextSlide() {
      // console.log(`Showing next slide for category: ${this.category}, image index: ${this.currentImageIndex}`);
      this.slides.style.backgroundImage = `url('img/gallery/${this.category}/480x300/${this.currentImageIndex}-thumb.jpg')`;
      this.currentImageIndex = (this.currentImageIndex % this.imageCount) + 1;
    }

    showPreviousSlide() {
      // console.log(`Showing previous slide for category: ${this.category}, image index: ${this.currentImageIndex}`);
      this.currentImageIndex = (this.currentImageIndex - 2 + this.imageCount) % this.imageCount + 1;
      this.slides.style.backgroundImage = `url('img/gallery/${this.category}/480x300/${this.currentImageIndex}-thumb.jpg')`;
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