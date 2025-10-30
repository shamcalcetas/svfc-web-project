// Portal Link Confirmation Procced
// Event delegation for Portal link confirmation
document.addEventListener('click', function(event) {
  // Check if clicked element is the Portal link or inside it
  if (event.target.matches('.portal-link') || event.target.closest('.portal-link')) {
    event.preventDefault(); // Stop default navigation
    let proceed = confirm("You are about to leave the page and go to the Portal. Proceed?");
    if (proceed) {
      window.location.href = event.target.href || event.target.closest('.portal-link').href;
    }
  }
});


// Enroll Button Confirmation
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.enroll-btn').forEach(link => {
    link.addEventListener('click', function(event) {
      event.preventDefault();
      let proceed = confirm("You are about to leave the page and go to the Enrollment. Proceed?");
      if (proceed) {
        window.location.href = this.href;
      }
    });
  });
});



// Menu Toggle

function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('active');
}

document.addEventListener("DOMContentLoaded", function () {
  const topBarRight = document.querySelector(".top-bar-right");
  const navLinks = document.querySelector(".nav-links");

  // Remove any previously injected mobile items before adding again
  function resetMobileItems() {
    const oldMobileItems = document.querySelectorAll(".mobile-topbar-item, .mobile-enroll-item");
    oldMobileItems.forEach(item => item.remove());
  }

  function moveTopbarLinksToMenu() {
    resetMobileItems();

    if (window.innerWidth <= 768 && topBarRight && navLinks) {
      const topBarLinks = topBarRight.querySelectorAll("a");

      // Create a fragment for efficiency
      const fragment = document.createDocumentFragment();

      // Add top-bar links except the search icon
      topBarLinks.forEach(link => {
        // Skip the icon version of search
        if (link.querySelector("i")) return;

        const li = document.createElement("li");
        li.classList.add("mobile-topbar-item");
        li.appendChild(link.cloneNode(true));
        fragment.appendChild(li);
      });

      // Add “Search” item (always visible input only)
      const searchItem = document.createElement("li");
      searchItem.classList.add("mobile-topbar-item", "mobile-search-item");

      // Create input
      const searchInput = document.createElement("input");
      searchInput.type = "text";
      searchInput.placeholder = "Search";

      searchItem.appendChild(searchInput);
      navLinks.insertBefore(searchItem, navLinks.firstChild);


      // Insert top-bar group (Login, Portal, Contact, About, Search) before the main menu links
      navLinks.prepend(fragment);

      // Add “Enroll Now” button at the very bottom
      const enrollItem = document.createElement("li");
      enrollItem.classList.add("mobile-enroll-item");
      const enrollLink = document.createElement("a");
      enrollLink.textContent = "Enroll Now";
      enrollLink.href = "#";
      enrollItem.appendChild(enrollLink);
      navLinks.appendChild(enrollItem);
    }
  }

  // Run once at load
  moveTopbarLinksToMenu();

  // Handle resize
  window.addEventListener("resize", () => {
    resetMobileItems();
    moveTopbarLinksToMenu();
  });
});


// Desktop Search Toggle
document.addEventListener("DOMContentLoaded", function() {
    const searchLink = document.getElementById("desktop-search");
    if (!searchLink) return;

    // Create input once
    let input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Search";
    searchLink.appendChild(input);

    const icon = searchLink.querySelector("i");

    // Click on icon to toggle input
    searchLink.addEventListener("click", function(e) {
        e.preventDefault();

        if(window.innerWidth <= 768) return; // Desktop only

        if(input.classList.contains("active")) {
            input.classList.remove("active");
            icon.style.display = "inline-block";
        } else {
            input.classList.add("active");
            icon.style.display = "none";
            input.focus();
        }
    });

    // Hide input on blur and restore icon
    input.addEventListener("blur", function() {
        input.classList.remove("active");
        icon.style.display = "inline-block";
    });
});





// Carousel Functionality

let currentIndex = 0; // Initialize the current slide index
const slideInterval = 4000; // 4 seconds interval for auto-play

// Function to move to the next or previous slide
function moveSlide(direction) {
    const slides = document.querySelectorAll('#carousel > div');
    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = slides.length - 1; // Loop back to the last slide
    } else if (currentIndex >= slides.length) {
        currentIndex = 0; // Loop back to the first slide
    }

    // Move the carousel to the correct position
    document.getElementById('carousel').style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update the circular indicators
    updateIndicators();
}

// Function to go directly to a specific slide by index
function goToSlide(index) {
    const slides = document.querySelectorAll('#carousel > div');
    currentIndex = index;

    // Move the carousel to the correct position
    document.getElementById('carousel').style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update the circular indicators
    updateIndicators();
}

// Function to update the circular indicators based on the current slide
function updateIndicators() {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        indicator.style.backgroundColor = (index === currentIndex) ? '#cc346d' : '#fff';
    });
}

// Auto-play function
function autoPlay() {
    setInterval(() => {
        moveSlide(1); // Move to the next slide
    }, slideInterval);
}

// Start auto-play when the page loads
window.addEventListener('load', autoPlay);




// Animated Count

document.addEventListener("DOMContentLoaded", function () {
    function animateCount(elementId, start, end, duration) {
        let startTime = null;
        const element = document.getElementById(elementId);
        
        function updateNumber(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value;
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        }
        
        requestAnimationFrame(updateNumber);
    }

    animateCount("counter1", 0, 500, 5000);
    animateCount("counter2", 0, 750, 2000);
    animateCount("counter3", 0, 1000, 2000);
});



// FAQ Accordion
document.addEventListener("DOMContentLoaded", function() {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        question.addEventListener("click", () => {
            // Close other open accordions
            faqItems.forEach(i => {
                if (i !== item) {
                    i.classList.remove("active");
                }
            });
            // Toggle current one
            item.classList.toggle("active");
        });
    });
});



// Modal Image, clickable with close button
document.addEventListener("DOMContentLoaded", function () {
  const popupImages = document.querySelectorAll('.popup-image');
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const closeModal = document.getElementById('closeModal');

  popupImages.forEach(img => {
    img.addEventListener('click', () => {
      modal.style.display = 'flex';
      modalImg.src = img.src;
    });
  });

  closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
});



// Film Strip Auto Scroll
const filmStrip = document.querySelector('.film-strip');
let scrollAmount = 0;

function autoScrollFilmStrip() {
  if (!filmStrip) return;

  scrollAmount += 1; // speed — increase for faster scroll
  filmStrip.scrollLeft = scrollAmount;

  // when reach end, go back to start
  if (scrollAmount >= filmStrip.scrollWidth - filmStrip.clientWidth) {
    scrollAmount = 0;
  }

  requestAnimationFrame(autoScrollFilmStrip);
}

// Start auto scroll when page loads
window.addEventListener('load', autoScrollFilmStrip);




// Admission Policy Accordion
document.addEventListener("DOMContentLoaded", () => {
  const accordionItems = document.querySelectorAll(".accordion-item");

  accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    header.addEventListener("click", () => {
      // Close other accordions
      accordionItems.forEach((i) => {
        if (i !== item) {
          i.classList.remove("active");
        }
      });
      // Toggle the clicked one
      item.classList.toggle("active");
    });
  });
});
