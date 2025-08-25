// Scroll reveal
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) {
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
    }
}
window.addEventListener("scroll", reveal);
reveal();

// Portfolio items
const portfolioItems = [
    { category: 'short-form', thumbnail: 'https://img.youtube.com/vi/NdMGlOADdrU/hqdefault.jpg', videoId: 'NdMGlOADdrU' },
    { category: 'gaming', thumbnail: 'https://img.youtube.com/vi/58xxjHXyq6g/hqdefault.jpg', videoId: '58xxjHXyq6g' },
    { category: 'ecommerce', thumbnail: 'https://img.youtube.com/vi/6Qjof8uHr9s/hqdefault.jpg', videoId: '6Qjof8uHr9s' },
    { category: 'long-form', thumbnail: 'https://img.youtube.com/vi/J-zn8PdvZOU/hqdefault.jpg', videoId: 'J-zn8PdvZOU' },
    { category: 'anime', thumbnail: 'https://img.youtube.com/vi/SCGm5lg6a0g/hqdefault.jpg', videoId: 'SCGm5lg6a0g' },
    { category: 'football', thumbnail: 'https://img.youtube.com/vi/h-VTGAZ5s90/hqdefault.jpg', videoId: 'h-VTGAZ5s90' },
    { category: 'ads', thumbnail: 'https://img.youtube.com/vi/oio3JCUhl5Q/hqdefault.jpg', videoId: 'oio3JCUhl5Q' },
    { category: 'documentry', thumbnail: 'https://img.youtube.com/vi/8FtCw7OfGNg/hqdefault.jpg', videoId: '8FtCw7OfGNg' },
    { category: 'color grading', thumbnail: 'https://img.youtube.com/vi/Mk6peo7W0Yc/hqdefault.jpg', videoId: 'Mk6peo7W0Yc' },
    // Add more as needed
];

const portfolioGrid = document.getElementById('portfolio-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxIframe = document.getElementById('lightbox-iframe');
const closeLightbox = document.getElementById('close-lightbox');

function renderPortfolio(filter = 'all') {
    portfolioGrid.innerHTML = '';
    const filtered = filter === 'all' ? portfolioItems : portfolioItems.filter(i => i.category === filter);
    filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'portfolio-item reveal cursor-pointer overflow-hidden rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300';
        div.dataset.videoId = item.videoId;
        div.innerHTML = `<img src="${item.thumbnail}" alt="${item.category}" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-white" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/></svg>
        </div>`;
        portfolioGrid.appendChild(div);
    });
    reveal();
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        renderPortfolio(button.dataset.filter);
    });
});

portfolioGrid.addEventListener('click', e => {
    const item = e.target.closest('.portfolio-item');
    if (item) {
        const videoId = item.dataset.videoId;
        lightboxIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        lightbox.style.display = 'block';
    }
});

closeLightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
    lightboxIframe.src = '';
});

window.addEventListener('click', e => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
        lightboxIframe.src = '';
    }
});

document.addEventListener('keydown', e => {
    if (e.key === "Escape") {
        lightbox.style.display = 'none';
        lightboxIframe.src = '';
    }
});

renderPortfolio();
