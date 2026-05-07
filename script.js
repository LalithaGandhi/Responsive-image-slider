// ✅ Image Array (At least 5 images)
const images = [
 /* "https://picsum.photos/id/1015/800/400",
  "https://picsum.photos/id/1016/800/400",
  "https://picsum.photos/id/1018/800/400",
  "https://picsum.photos/id/1020/800/400",
  "https://picsum.photos/id/1024/800/400",*/
  {  
    src:'image/1.jpg',
    caption:'Petals of peace, colors of joy',
    alt:'sun over the horizon'},
    {  
    src:'image/2.jpg',
    caption:'Happiness blossoms from within',
    alt:'sun over the horizon'},
    {  
    src:'image/3.jpg',
    caption:'Every flower is a soul blossoming in nature',
    alt:'sun over the horizon'},
    {  
    src:'image/4.jpg',
    caption:'Let your dream bloom like flowers',
    alt:'sun over the horizon'},
    {  
    src:'image/5.jpg',
    caption:'Bloom where you are planted',
    alt:'sun over the horizon'}
];

// ✅ Current Image Index
let currentIndex = 0;

// ✅ DOM Elements
const sliderImage = document.getElementById("sliderImage");
const indicator = document.getElementById("indicator");
const caption=document.getElementById("caption");

// ✅ Display First Image When Page Loads
function showImage(index) {
  sliderImage.style.opacity = 0;

  setTimeout(() => {
    sliderImage.src = images[index].src;
    caption.textContent=images[index].caption;
    indicator.textContent = `${index + 1} / ${images.length}`;
    sliderImage.style.opacity = 1;
  }, 300);
}

// ✅ Next Image Function
function nextImage() {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0; // Loop back to first image
  }
  showImage(currentIndex);
}

// ✅ Previous Image Function
function prevImage() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1; // Go to last image
  }
  showImage(currentIndex);
}

// ✅ Automatic Slideshow (Every 3 seconds)
setInterval(() => {nextImage();}, 3000);

// ✅ Initial Load
showImage(currentIndex);
