// Image overlay for the project page galleries
document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('imageOverlay');
    if (!overlay) return;

    const overlayImage = document.getElementById('overlayImage');
    const prevButton = document.getElementById('prevImage');
    const nextButton = document.getElementById('nextImage');
    let currentImageIndex = 0;
    let galleryImages = [];

    // Add click handlers to all gallery images
    // We target images inside grids or specifically marked containers to avoid opening ui icons
    const potentialImages = document.querySelectorAll('.grid img, .glass-panel img:not(.icon)');
    potentialImages.forEach((img) => {
        // Simple check to ensure we aren't clicking a small icon
        if (img.width < 100 || img.height < 100) return;

        img.addEventListener('click', function () {
            // Re-query in case of dynamic content, but usually static
            galleryImages = Array.from(potentialImages).filter(i => i.width >= 100);
            // Find the real index in the filtered list
            currentImageIndex = galleryImages.indexOf(img);

            showImage(currentImageIndex);
            openOverlay();
        });
    });

    function openOverlay() {
        overlay.classList.remove('hidden');
        overlay.style.display = 'flex';
        // Force reflow
        void overlay.offsetWidth;
        overlay.classList.remove('opacity-0');
        document.body.style.overflow = 'hidden';
    }

    // Move forwards or backwards through the gallery, wrapping around
    function stepImage(offset) {
        currentImageIndex = (currentImageIndex + offset + galleryImages.length) % galleryImages.length;
        showImage(currentImageIndex);
    }

    prevButton.addEventListener('click', function (e) {
        e.stopPropagation();
        stepImage(-1);
    });

    nextButton.addEventListener('click', function (e) {
        e.stopPropagation();
        stepImage(1);
    });

    // Handle keyboard navigation
    document.addEventListener('keydown', function (e) {
        if (overlay.style.display === 'flex') {
            if (e.key === 'Escape') {
                closeImageOverlay();
            } else if (e.key === 'ArrowLeft') {
                stepImage(-1);
            } else if (e.key === 'ArrowRight') {
                stepImage(1);
            }
        }
    });

    // Close overlay when clicking outside the image
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay || e.target.tagName === 'BUTTON' || e.target.closest('#closeOverlay')) {
            closeImageOverlay();
        }
    });

    // Function to show image at specific index
    function showImage(index) {
        if (galleryImages.length === 0) return;
        const img = galleryImages[index];
        overlayImage.src = img.src;
        overlayImage.alt = img.alt;
    }
});

// Function to close the image overlay
function closeImageOverlay() {
    const overlay = document.getElementById('imageOverlay');
    overlay.classList.add('opacity-0');

    setTimeout(() => {
        overlay.style.display = 'none';
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}
