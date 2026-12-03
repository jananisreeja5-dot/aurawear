// AURA ARRIVALS MOBILE CLICK ANIMATION

document.querySelectorAll(".aura-arrival-card").forEach(card => {

    card.addEventListener("click", function(e) {

        e.preventDefault();

        this.classList.toggle("active");

    });

});



// ser
// AURA WEAR MOBILE SERVICE CARD CLICK

document.addEventListener("DOMContentLoaded", function () {

    const serviceCards = document.querySelectorAll(".aura-style-card");

    serviceCards.forEach(function (card) {

        card.addEventListener("click", function () {

            if (window.innerWidth <= 550) {

                serviceCards.forEach(function (item) {
                    if (item !== card) {
                        item.classList.remove("active");
                    }
                });

                card.classList.toggle("active");

            }

        });

    });

});



// ani

/* AURA WEAR CATEGORY MOBILE TAP ANIMATION */

document.addEventListener("click", function (e) {

    const card = e.target.closest(".awcat-card");

    if (!card) return;

    if (window.matchMedia("(max-width: 600px)").matches &&
        window.matchMedia("(hover: none)").matches) {

        if (!card.classList.contains("is-active")) {

            e.preventDefault();

            document.querySelectorAll(".awcat-card").forEach(item => {
                item.classList.remove("is-active");
            });

            card.classList.add("is-active");
        }
    }

});





// look



// AURA WEAR - COMMON LIGHTBOX

document.addEventListener("DOMContentLoaded", function () {

    const images = document.querySelectorAll(".aw-lightbox-image");

    const lightbox = document.getElementById("awlookLightbox");
    const preview = document.getElementById("awlookPreview");

    const closeBtn = document.getElementById("awlookClose");
    const prevBtn = document.getElementById("awlookPrev");
    const nextBtn = document.getElementById("awlookNext");

    if (!lightbox || !preview || !closeBtn || !prevBtn || !nextBtn) {
        return;
    }

    let currentImages = [];
    let currentIndex = 0;

    function showImage(index) {
        currentIndex = (index + currentImages.length) % currentImages.length;

        preview.src = currentImages[currentIndex].src;
        preview.alt = currentImages[currentIndex].alt;
    }

    function openLightbox(img) {

        const group = img.dataset.lightboxGroup;

        currentImages = Array.from(images).filter(function (image) {
            return image.dataset.lightboxGroup === group;
        });

        currentIndex = currentImages.indexOf(img);

        if (currentIndex < 0 || currentImages.length === 0) return;

        showImage(currentIndex);

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    // IMAGE AND CARD CLICK
    document.addEventListener("click", function (e) {

        let img = e.target.closest(".aw-lightbox-image");

        // If card overlay receives the click
        if (!img) {
            const card = e.target.closest(
                ".aura-card, .aura-men-card, .aura-kids-box"
            );

            if (card) {
                img = card.querySelector(".aw-lightbox-image");
            }
        }

        if (img) {
            openLightbox(img);
        }

    });

    nextBtn.addEventListener("click", function () {
        showImage(currentIndex + 1);
    });

    prevBtn.addEventListener("click", function () {
        showImage(currentIndex - 1);
    });

    function closeLightbox() {
        lightbox.classList.remove("active");
        preview.src = "";
        document.body.style.overflow = "";
    }

    closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (e) {

        if (!lightbox.classList.contains("active")) return;

        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") showImage(currentIndex + 1);
        if (e.key === "ArrowLeft") showImage(currentIndex - 1);

    });

});
// feedback

document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".aura-feedback-section");

    if (!section) {
        console.log("Feedback section not found");
        return;
    }

    const steps = [
        document.getElementById("aura-step-product"),
        document.getElementById("aura-step-delivery"),
        document.getElementById("aura-step-experience"),
        document.getElementById("aura-step-summary")
    ];

    const progress = document.getElementById("auraProgress");
    const stepCount = document.getElementById("auraStepCount");
    const stepName = document.getElementById("auraStepName");

    const names = [
        "Product Quality",
        "Delivery Experience",
        "Overall Experience"
    ];

    let currentStep = 0;
    let ratings = {};

    function showStep(index) {

        steps.forEach(function (step) {
            step.classList.remove("active");
        });

        steps[index].classList.add("active");

        currentStep = index;

        if (index < 3) {
            progress.style.width = ((index + 1) * 33.33) + "%";
            stepCount.textContent = "STEP 0" + (index + 1) + " / 03";
            stepName.textContent = names[index];
        } else {
            progress.style.width = "100%";
            stepCount.textContent = "COMPLETED";
            stepName.textContent = "Thank You";
        }
    }


    // NEXT BUTTON

    section.addEventListener("click", function (event) {

        const nextButton = event.target.closest(".aura-feedback-next");

        if (!nextButton || !section.contains(nextButton)) return;

        const current = steps[currentStep];

        const selected = current.querySelector('input[type="radio"]:checked');

        const error = current.querySelector(".aura-feedback-error");

        if (!selected) {
            error.style.display = "block";
            error.classList.add("visible");
            return;
        }

        error.style.display = "none";
        error.classList.remove("visible");

        const category = current.querySelector(".aura-feedback-options").dataset.category;

        ratings[category] = selected.value;

        const nextId = nextButton.getAttribute("data-next");

        const nextIndex = steps.findIndex(function (step) {
            return step && step.id === nextId;
        });

        if (nextIndex !== -1) {
            showStep(nextIndex);
        } else {
            console.log("Next step ID not found:", nextId);
        }

    });


    // BACK BUTTON

    section.addEventListener("click", function (event) {

        const backButton = event.target.closest(".aura-feedback-back");

        if (!backButton || !section.contains(backButton)) return;

        if (currentStep > 0) {
            showStep(currentStep - 1);
        }

    });


    // SUBMIT

    section.addEventListener("click", function (event) {

        const submitButton = event.target.closest(".aura-feedback-submit");

        if (!submitButton || !section.contains(submitButton)) return;

        const current = steps[currentStep];

        const selected = current.querySelector('input[type="radio"]:checked');

        const error = current.querySelector(".aura-feedback-error");

        if (!selected) {
            error.style.display = "block";
            error.classList.add("visible");
            return;
        }

        const category = current.querySelector(".aura-feedback-options").dataset.category;

        ratings[category] = selected.value;

        section.querySelector("#aura-summary-product").textContent = ratings["Product Quality"];
        section.querySelector("#aura-summary-delivery").textContent = ratings["Delivery Experience"];
        section.querySelector("#aura-summary-overall").textContent = ratings["Overall Experience"];

        showStep(3);

    });


    // RATE AGAIN

    section.addEventListener("click", function (event) {

        const againButton = event.target.closest(".aura-feedback-again");

        if (!againButton || !section.contains(againButton)) return;

        section.querySelectorAll('input[type="radio"]').forEach(function (radio) {
            radio.checked = false;
        });

        section.querySelectorAll(".aura-feedback-error").forEach(function (error) {
            error.style.display = "none";
            error.classList.remove("visible");
        });

        ratings = {};

        showStep(0);

    });


    // REMOVE ERROR ON SELECTION

    section.querySelectorAll('input[type="radio"]').forEach(function (radio) {

        radio.addEventListener("change", function () {

            const error = radio.closest(".aura-feedback-step")
                .querySelector(".aura-feedback-error");

            error.style.display = "none";
            error.classList.remove("visible");

        });

    });

});
// offer
// OFFERS CAROUSEL

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".aw-slide");
    const prevBtn = document.getElementById("awPrev");
    const nextBtn = document.getElementById("awNext");
    const current = document.getElementById("awCurrent");

    if (!slides.length || !prevBtn || !nextBtn) return;

    let index = 0;
    let autoSlide;

    function showSlide(i) {
        slides.forEach(slide => slide.classList.remove("active"));

        index = (i + slides.length) % slides.length;

        slides[index].classList.add("active");

        if (current) {
            current.textContent = String(index + 1).padStart(2, "0");
        }
    }

    function nextSlide() {
        showSlide(index + 1);
    }

    function prevSlide() {
        showSlide(index - 1);
    }

    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, 3000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    nextBtn.addEventListener("click", function () {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener("click", function () {
        prevSlide();
        resetAutoSlide();
    });

    showSlide(0);
    startAutoSlide();

});

// 

// ser

(function () {

    function initAuraServices() {

        const cardWraps = document.querySelectorAll(
            '.aura-services-card-wrap'
        );

        if (cardWraps.length === 0) {
            setTimeout(initAuraServices, 100);
            return;
        }

        const originalRotations = [4, -5, 6, -3, -8];
        const originalZIndexes = [5, 4, 3, 2, 1];

        let lastHoveredIndex = null;

        cardWraps.forEach((card, index) => {

            card.addEventListener('mouseenter', function () {

                if (
                    lastHoveredIndex !== null &&
                    lastHoveredIndex !== index
                ) {
                    cardWraps[lastHoveredIndex].style.zIndex =
                        originalZIndexes[lastHoveredIndex];
                }

                lastHoveredIndex = index;

                card.style.zIndex = '100';

                cardWraps.forEach((otherCard, otherIndex) => {

                    if (otherIndex !== index) {

                        const distance = otherIndex - index;
                        const movement = distance * 180;
                        const rotation = originalRotations[otherIndex];

                        if (otherIndex !== lastHoveredIndex) {
                            otherCard.style.zIndex =
                                originalZIndexes[otherIndex];
                        }

                        if (Math.abs(distance) === 1) {

                            otherCard.style.transform =
                                `translateX(${movement}px) rotate(${rotation}deg) scale(0.92)`;

                        } else {

                            otherCard.style.transform =
                                `translateX(${movement}px) rotate(${rotation}deg) scale(0.95)`;

                        }

                    }

                });

            });


            card.addEventListener('mouseleave', function () {

                cardWraps.forEach((otherCard, otherIndex) => {

                    if (otherIndex !== index) {
                        otherCard.style.transform = '';
                    }

                });

            });

        });

    }


    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initAuraServices
        );

    } else {

        initAuraServices();

    }

})();



// home form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Successful!");

    contactForm.reset();
});

// nav

function toggleAuraMenu() {

    const auraMenu = document.getElementById("auraMobileMenu");

    auraMenu.classList.toggle("show-menu");

}

// carosel

/* AURA WEAR HOME CAROUSEL */

document.addEventListener("DOMContentLoaded", function () {

    const main = document.querySelector("main");
    const slider = main?.querySelector(".slider");
    const nextBtn = main?.querySelector(".nav .next");
    const prevBtn = main?.querySelector(".nav .prev");

    if (!slider || !nextBtn || !prevBtn) return;

    // NEXT ARROW
    nextBtn.addEventListener("click", function () {

        const items = slider.querySelectorAll(".item");

        if (items.length > 0) {
            slider.appendChild(items[0]);
        }

    });

    // PREVIOUS ARROW
    prevBtn.addEventListener("click", function () {

        const items = slider.querySelectorAll(".item");

        if (items.length > 0) {
            slider.prepend(items[items.length - 1]);
        }

    });

});



// look



// AURA WEAR - COMMON LIGHTBOX

document.addEventListener("DOMContentLoaded", function () {

    const images = document.querySelectorAll(".aw-lightbox-image");

    const lightbox = document.getElementById("awlookLightbox");
    const preview = document.getElementById("awlookPreview");

    const closeBtn = document.getElementById("awlookClose");
    const prevBtn = document.getElementById("awlookPrev");
    const nextBtn = document.getElementById("awlookNext");

    if (!lightbox || !preview || !closeBtn || !prevBtn || !nextBtn) {
        return;
    }

    let currentImages = [];
    let currentIndex = 0;

    function showImage(index) {
        currentIndex = (index + currentImages.length) % currentImages.length;

        preview.src = currentImages[currentIndex].src;
        preview.alt = currentImages[currentIndex].alt;
    }

    function openLightbox(img) {

        const group = img.dataset.lightboxGroup;

        currentImages = Array.from(images).filter(function (image) {
            return image.dataset.lightboxGroup === group;
        });

        currentIndex = currentImages.indexOf(img);

        if (currentIndex < 0 || currentImages.length === 0) return;

        showImage(currentIndex);

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    // IMAGE AND CARD CLICK
    document.addEventListener("click", function (e) {

        let img = e.target.closest(".aw-lightbox-image");

        // If card overlay receives the click
        if (!img) {
            const card = e.target.closest(
                ".aura-card, .aura-men-card, .aura-kids-box"
            );

            if (card) {
                img = card.querySelector(".aw-lightbox-image");
            }
        }

        if (img) {
            openLightbox(img);
        }

    });

    nextBtn.addEventListener("click", function () {
        showImage(currentIndex + 1);
    });

    prevBtn.addEventListener("click", function () {
        showImage(currentIndex - 1);
    });

    function closeLightbox() {
        lightbox.classList.remove("active");
        preview.src = "";
        document.body.style.overflow = "";
    }

    closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (e) {

        if (!lightbox.classList.contains("active")) return;

        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") showImage(currentIndex + 1);
        if (e.key === "ArrowLeft") showImage(currentIndex - 1);

    });

});



/* AURA WEAR SERVICE CARD INTERACTION */

(function () {

    const auraServiceCards =
        document.querySelectorAll('.aura-service-wrap');

    auraServiceCards.forEach((card, index) => {

        card.addEventListener('mouseenter', function () {

            auraServiceCards.forEach((otherCard, otherIndex) => {

                if (otherIndex !== index) {

                    const distance = otherIndex - index;

                    otherCard.style.transform =
                        `translateX(${distance * 18}px)`;

                }

            });

        });


        card.addEventListener('mouseleave', function () {

            auraServiceCards.forEach(otherCard => {

                otherCard.style.transform = '';

            });

        });

    });

})();
// ser

(function () {

    function initAuraServices() {

        const cardWraps = document.querySelectorAll(
            '.aura-services-card-wrap'
        );

        if (cardWraps.length === 0) {
            setTimeout(initAuraServices, 100);
            return;
        }

        const originalRotations = [4, -5, 6, -3, -8];
        const originalZIndexes = [5, 4, 3, 2, 1];

        let lastHoveredIndex = null;

        cardWraps.forEach((card, index) => {

            card.addEventListener('mouseenter', function () {

                if (
                    lastHoveredIndex !== null &&
                    lastHoveredIndex !== index
                ) {
                    cardWraps[lastHoveredIndex].style.zIndex =
                        originalZIndexes[lastHoveredIndex];
                }

                lastHoveredIndex = index;

                card.style.zIndex = '100';

                cardWraps.forEach((otherCard, otherIndex) => {

                    if (otherIndex !== index) {

                        const distance = otherIndex - index;
                        const movement = distance * 180;
                        const rotation = originalRotations[otherIndex];

                        if (otherIndex !== lastHoveredIndex) {
                            otherCard.style.zIndex =
                                originalZIndexes[otherIndex];
                        }

                        if (Math.abs(distance) === 1) {

                            otherCard.style.transform =
                                `translateX(${movement}px) rotate(${rotation}deg) scale(0.92)`;

                        } else {

                            otherCard.style.transform =
                                `translateX(${movement}px) rotate(${rotation}deg) scale(0.95)`;

                        }

                    }

                });

            });


            card.addEventListener('mouseleave', function () {

                cardWraps.forEach((otherCard, otherIndex) => {

                    if (otherIndex !== index) {
                        otherCard.style.transform = '';
                    }

                });

            });

        });

    }


    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initAuraServices
        );

    } else {

        initAuraServices();

    }

})();

// order

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("auraCheckoutForm");

    const successPopup = document.getElementById("auraSuccessMessage");

    const orderNumber = document.getElementById("auraOrderNumber");

    const closeButton = document.getElementById("auraSuccessClose");

    const continueButton = document.getElementById("auraContinueBtn");

    const quantityInput = document.getElementById("auraQuantity");

    const totalQuantity = document.getElementById("auraTotalQuantity");

    const grandTotal = document.getElementById("auraGrandTotal");

    const dressSize = document.getElementById("auraDressSize");

    const dressColor = document.getElementById("auraDressColor");

    const successDressDetails = document.getElementById("auraSuccessDressDetails");

    const successPrice = document.getElementById("auraSuccessPrice");

    const price = 2199;


    // UPDATE TOTAL PRICE

    function updateAuraTotal() {

        let quantity = Number(quantityInput.value);

        if (!quantity || quantity < 1) {
            quantity = 1;
        }

        if (quantity > 10) {
            quantity = 10;
            quantityInput.value = 10;
        }

        totalQuantity.textContent = quantity;

        grandTotal.textContent =
            "₹" + (price * quantity).toLocaleString("en-IN");

    }

    quantityInput.addEventListener("input", updateAuraTotal);


    // FORM SUBMIT

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        // Check form validation

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Generate unique demo order ID

        const orderID = "AURA" +
            Math.floor(100000 + Math.random() * 900000);

        // Get quantity

        const quantity = Number(quantityInput.value);

        // Display order details

        orderNumber.textContent = orderID;

        successDressDetails.textContent =
            "Size: " + dressSize.value +
            " | Colour: " + dressColor.value +
            " | Quantity: " + quantity;

        successPrice.textContent =
            "₹" + (price * quantity).toLocaleString("en-IN");

        // Show success popup

        successPopup.classList.add("aura-checkout-show");

        // Disable background scrolling

        document.body.style.overflow = "hidden";

    });


    // CLOSE POPUP

    function closeAuraPopup() {

        successPopup.classList.remove("aura-checkout-show");

        document.body.style.overflow = "";

    }


    closeButton.addEventListener("click", closeAuraPopup);


    // CONTINUE SHOPPING

    continueButton.addEventListener("click", function () {

        window.location.href = "collection.html";

    });


    // CLICK OUTSIDE POPUP

    successPopup.addEventListener("click", function (event) {

        if (event.target === successPopup) {
            closeAuraPopup();
        }

    });


    // ESCAPE KEY

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            successPopup.classList.contains("aura-checkout-show")) {

            closeAuraPopup();

        }

    });


    // INITIAL TOTAL

    updateAuraTotal();

});


// 
// gallery
// AURA ARRIVALS MOBILE CLICK

document.querySelectorAll(".aura-arrival-card").forEach(card => {

    card.addEventListener("click", function(e) {

        e.preventDefault();

        // Close other cards
        document.querySelectorAll(".aura-arrival-card").forEach(item => {
            if (item !== this) {
                item.classList.remove("active");
            }
        });

        // Toggle clicked card
        this.classList.toggle("active");

    });

});
// card
// ABOUT IMAGE

const auraAboutImage = document.querySelector(".aura-about-main-image");
const auraAboutZoom = document.getElementById("auraAboutZoom");
const auraAboutZoomImage = document.getElementById("auraAboutZoomImage");

if (auraAboutImage && auraAboutZoom && auraAboutZoomImage) {

    auraAboutImage.addEventListener("click", function () {

        auraAboutZoomImage.src = this.src;
        auraAboutZoom.classList.add("active");

    });

    auraAboutZoom.addEventListener("click", function (event) {

        if (event.target === auraAboutZoom) {
            auraAboutZoom.classList.remove("active");
        }

    });

}

// reviews
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".marquee-track");
  if (!track) return;

  // Grab the original elements
  const items = Array.from(track.querySelectorAll(".marquee-item"));
  if (items.length === 0) return;

  // Perfectly mirror and clone the items to build a seamless continuous visual chain
  items.forEach((original) => {
    const clone = original.cloneNode(true);
    clone.classList.add("marquee-clone");
    track.appendChild(clone);
  });
});
// collect

const auraHeroSlides = document.querySelectorAll(
    '.aura-hero-slide'
);

let auraHeroIndex = 0;

setInterval(function () {

    auraHeroSlides[auraHeroIndex].classList.remove('active');

    auraHeroIndex++;

    if (auraHeroIndex >= auraHeroSlides.length) {
        auraHeroIndex = 0;
    }

    auraHeroSlides[auraHeroIndex].classList.add('active');

}, 5000);
// men

const menSlides = document.querySelectorAll(".aura-men-slide");

let currentMenSlide = 0;

function showMenSlide() {
  menSlides[currentMenSlide].classList.remove("active");

  currentMenSlide++;

  if (currentMenSlide >= menSlides.length) {
    currentMenSlide = 0;
  }

  menSlides[currentMenSlide].classList.add("active");
}

setInterval(showMenSlide, 5000);
// kids
const kidsSlides = document.querySelectorAll(".aura-kids-slide");

let currentKidsSlide = 0;

function showKidsSlide() {

  kidsSlides[currentKidsSlide].classList.remove("active");

  currentKidsSlide++;

  if (currentKidsSlide >= kidsSlides.length) {
    currentKidsSlide = 0;
  }

  kidsSlides[currentKidsSlide].classList.add("active");
}

setInterval(showKidsSlide, 5000);



// counter

// AURA WEAR COUNTER ANIMATION

const auraCounterSection = document.querySelector(
    ".aura-counter-section"
);

if (auraCounterSection) {

    const auraCounters = auraCounterSection.querySelectorAll(
        ".aura-count"
    );

    let auraCounterStarted = false;

    const auraObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting && !auraCounterStarted) {

                auraCounterStarted = true;

                auraCounters.forEach(counter => {

                    const target = Number(counter.dataset.target);
                    const duration = 2000;
                    const startTime = performance.now();

                    function updateCounter(currentTime) {

                        const elapsed = currentTime - startTime;

                        const progress = Math.min(
                            elapsed / duration, 1
                        );

                        // Smooth ease-out animation
                        const easeOut = 1 - Math.pow(1 - progress, 4);

                        const currentNumber = Math.floor(
                            easeOut * target
                        );

                        counter.textContent = currentNumber;

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }

                    }

                    requestAnimationFrame(updateCounter);

                });

                auraObserver.disconnect();

            }

        });

    }, {
        threshold: 0.4
    });

    auraObserver.observe(auraCounterSection);

}
// 


