
// =====================================
// 1. GALLERY IMAGE DATA
// =====================================

const galleryImages = [

    {
        title: "Mountain Dreams",
        category: "nature",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
    },

    {
        title: "Ocean Waves",
        category: "nature",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900"
    },

    {
        title: "Green Paradise",
        category: "nature",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"
    },

    {
        title: "Modern Architecture",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900"
    },

    {
        title: "City Geometry",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=900"
    },

    {
        title: "Urban Beauty",
        category: "architecture",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900"
    },

    {
        title: "Tropical Escape",
        category: "travel",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900"
    },

    {
        title: "Desert Adventure",
        category: "travel",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900"
    },

    {
        title: "Beautiful Journey",
        category: "travel",
        image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900"
    },

    {
        title: "Wild Beauty",
        category: "animals",
        image: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=900"
    },

    {
        title: "The Little Fox",
        category: "animals",
        image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900"
    },

    {
        title: "Into the Wild",
        category: "animals",
        image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=900"
    }

];


// =====================================
// IMAGE FALLBACK
// =====================================

const fallbackImage =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg"
             width="900" height="600"
             viewBox="0 0 900 600">

            <rect width="900" height="600" fill="#171717"/>

            <text x="450" y="275"
                  text-anchor="middle"
                  fill="#D9AD79"
                  font-size="48"
                  font-family="Georgia">
                FRAME.
            </text>

            <text x="450" y="335"
                  text-anchor="middle"
                  fill="#A9A29A"
                  font-size="20"
                  font-family="Arial">
                IMAGE UNAVAILABLE
            </text>
        </svg>
    `);


// =====================================
// 2. SELECT HTML ELEMENTS
// =====================================

const galleryGrid = document.getElementById("galleryGrid");

const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

// Lightbox image fallback
lightboxImage.addEventListener("error", () => {

    if (!lightboxImage.dataset.fallbackApplied) {

        lightboxImage.dataset.fallbackApplied = "true";

        lightboxImage.src = fallbackImage;

        lightboxImage.alt = "Image unavailable";

    }

});

const imageCaption = document.getElementById("imageCaption");

const imageCounter = document.getElementById("imageCounter");

const closeBtn = document.getElementById("closeBtn");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");


// =====================================
// 3. DISPLAY GALLERY IMAGES
// =====================================

let currentImages = galleryImages;

let currentIndex = 0;


function displayImages(images) {

    galleryGrid.innerHTML = "";

    images.forEach((item, index) => {

        const galleryItem = document.createElement("div");

        galleryItem.classList.add("gallery-item");
        
        galleryItem.innerHTML = `

            <div class="image-wrapper">

                <div class="image-placeholder">
                    <span>Loading photograph...</span>
                </div>

                <img
                    src="${item.image}"
                    alt="${item.title}"
                    class="gallery-image"
                    loading="lazy"
                    decoding="async"
                >

            </div>

            <div class="image-info">

                <h3>${item.title}</h3>

                <p>${item.category.toUpperCase()}</p>

            </div>

        `;

        // Handle image loading
        const imageWrapper =
            galleryItem.querySelector(".image-wrapper");

        const galleryImage =
            galleryItem.querySelector(".gallery-image");

        // When image loads successfully
        galleryImage.addEventListener("load", () => {

            imageWrapper.classList.add("is-loaded");

        });

        // When image fails to load
        galleryImage.addEventListener("error", () => {

            if (!galleryImage.dataset.fallbackApplied) {

                galleryImage.dataset.fallbackApplied = "true";

                galleryImage.src = fallbackImage;

                galleryImage.alt = "Image unavailable";

            }
            else {

                imageWrapper.classList.add("is-loaded");

            }

        });
        // Handle images already loaded from browser cache
        if (galleryImage.complete && galleryImage.naturalWidth > 0) {

            imageWrapper.classList.add("is-loaded");

        }


        galleryGrid.appendChild(galleryItem);


        // Make gallery item keyboard accessible

        galleryItem.setAttribute("tabindex", "0");

        galleryItem.setAttribute("role", "button");

        galleryItem.setAttribute(
            "aria-label",
            "View " + item.title
        );


        // Open selected image on click

        galleryItem.addEventListener("click", () => {

            currentIndex = index;

            openLightbox();

        });


        // Open selected image using keyboard

        galleryItem.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                currentIndex = index;

                openLightbox();

            }

        });

    });

}


// Display all images initially

displayImages(galleryImages);

// =====================================
// 4. CATEGORY FILTERS
// =====================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        // Highlight selected button

        button.classList.add("active");


        const category = button.dataset.category;


        // Filter images

        if (category === "all") {

            currentImages = galleryImages;

        } else {

            currentImages = galleryImages.filter(item => {

                return item.category === category;

            });

        }


        // Display filtered images

        displayImages(currentImages);

    });

});

// =====================================
// 5. OPEN LIGHTBOX
// =====================================


function openLightbox() {

    const selectedImage = currentImages[currentIndex];

    delete lightboxImage.dataset.fallbackApplied;

    lightboxImage.src = selectedImage.image;

    lightboxImage.alt = selectedImage.title;

    imageCaption.textContent =
        selectedImage.title + " | " +
        selectedImage.category.toUpperCase();

    // Update image counter
    imageCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") +
        " / " +
        String(currentImages.length).padStart(2, "0");

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}



// =====================================
// 6. CLOSE LIGHTBOX
// =====================================

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";

}


closeBtn.addEventListener("click", closeLightbox);


// Close when clicking outside the image

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});

// =====================================
// 7. NEXT IMAGE
// =====================================

function showNextImage() {

    currentIndex++;

    if (currentIndex >= currentImages.length) {

        currentIndex = 0;

    }

    openLightbox();

}


// =====================================
// 8. PREVIOUS IMAGE
// =====================================

function showPreviousImage() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = currentImages.length - 1;

    }

    openLightbox();

}


// Button events

nextBtn.addEventListener("click", showNextImage);

prevBtn.addEventListener("click", showPreviousImage);

// =====================================
// 9. KEYBOARD CONTROLS
// =====================================

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {

        return;

    }

    if (event.key === "ArrowRight") {

        showNextImage();

    }

    else if (event.key === "ArrowLeft") {

        showPreviousImage();

    }

    else if (event.key === "Escape") {

        closeLightbox();

    }

});
