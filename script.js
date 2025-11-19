// Default images
let images = [
    {src:'https://picsum.photos/500/300?random=1', category:'nature'},
    {src:'https://picsum.photos/500/300?random=2', category:'animals'},
    {src:'https://picsum.photos/500/300?random=3', category:'city'},
    {src:'https://picsum.photos/500/300?random=4', category:'nature'},
    {src:'https://picsum.photos/500/300?random=5', category:'animals'},
    {src:'https://picsum.photos/500/300?random=6', category:'city'},
    {src:'https://picsum.photos/500/300?random=7', category:'nature'},
    {src:'https://picsum.photos/500/300?random=8', category:'animals'},
    {src:'https://picsum.photos/500/300?random=9', category:'city'},
    {src:'https://picsum.photos/500/300?random=10', category:'nature'}
];

let currentIndex = 0;

function renderGallery() {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = '';

    images.forEach((img, index) => {
        const imageElement = document.createElement('img');
        imageElement.src = img.src;
        imageElement.dataset.category = img.category;
        imageElement.onclick = () => openLightbox(index);
        gallery.appendChild(imageElement);
    });
}

// FILE UPLOAD
fileInput.addEventListener('change', function(event){
    const files = event.target.files;

    for (let file of files) {
        const reader = new FileReader();

        reader.onload = function(e) {
            images.push({
                src: e.target.result,
                category: categorySelect.value
            });
            renderGallery();
        };

        reader.readAsDataURL(file);
    }
});

// FILTERS
function applyFilter(cat) {
    document.querySelectorAll('#gallery img').forEach(img => {
        if(cat === 'all' || img.dataset.category === cat) {
            img.style.display = 'block';
        } else {
            img.style.display = 'none';
        }
    });
}

// LIGHTBOX
function openLightbox(i) {
    currentIndex = i;
    document.getElementById('lightImg').src = images[i].src;
    document.getElementById('lightbox').style.display = 'flex';
}
function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}
function nextImg() {
    currentIndex = (currentIndex + 1) % images.length;
    document.getElementById('lightImg').src = images[currentIndex].src;
}
function prevImg() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    document.getElementById('lightImg').src = images[currentIndex].src;
}

renderGallery();