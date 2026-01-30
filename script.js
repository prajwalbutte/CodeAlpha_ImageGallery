document.addEventListener("DOMContentLoaded", () => {


    const exploreBtn = document.querySelector(".call-to-action");
    exploreBtn.addEventListener("click", () => {
        document.getElementById("gallery").scrollIntoView({
            behavior: "smooth"
        });
    });

    window.onbeforeunload = function () {
        window.scrollTo(0, 0);
    };

 
    const buttons = document.querySelectorAll(".filter-buttons button");
    const imageBoxes = document.querySelectorAll(".image-box");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const category = button.textContent.toLowerCase();

            imageBoxes.forEach(box => {
                const img = box.querySelector("img");
                const imgCategory = img.dataset.category;

                if (category === "all" || imgCategory === category) {
                    box.style.display = "block";
                } else {
                    box.style.display = "none";
                }
            });
        });
    });

   
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let visibleImages = [];
    let currentIndex = 0;

    function getVisibleImages() {
        return Array.from(document.querySelectorAll(".image-box"))
            .filter(box => box.style.display !== "none")
            .map(box => box.querySelector("img"));
    }

    imageBoxes.forEach(box => {
        const img = box.querySelector("img");

        img.addEventListener("click", () => {
            visibleImages = getVisibleImages();
            currentIndex = visibleImages.indexOf(img);

            if (currentIndex === -1) return;

            showImage();
            lightbox.style.display = "flex";
        });
    });

    function showImage() {
        if (visibleImages.length === 0) return;
        lightboxImg.src = visibleImages[currentIndex].src;
    }

  
    nextBtn.addEventListener("click", () => {
        if (visibleImages.length === 0) return;
        currentIndex = (currentIndex + 1) % visibleImages.length;
        showImage();
    });

  
    prevBtn.addEventListener("click", () => {
        if (visibleImages.length === 0) return;
        currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
        showImage();
    });

 
    closeBtn.addEventListener("click", () => {
        lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = "none";
        }
    });

});
