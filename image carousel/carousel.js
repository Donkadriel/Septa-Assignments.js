// Create an interactive image carousel that allows users to navigate through images using Next and Previous buttons. The carousel should also optionally rotate images automatically.


// to make sure that the script runs only after the page is fully loaded
document.addEventListener("DOMContentLoaded", () => {

// the list of images to rotate in the carousel
const images = ["./img/image1.jpg", "./img/image2.jpg", "./img/image3.jpg", "./img/image4.jpg", "./img/image5.jpg", "./img/image6.jpg",];


// to keep track of the currently displayed image
let index = 0;

// selecting the image element using its class
const imgElement = document.getElementsByClassName("carousel-image")[0];
// console.log(imgElement);

// selecting the previous button using its class
const prevButtton = document.getElementsByClassName("prevButton")[0];

// selecting the next button using its class
const nextButtton = document.getElementsByClassName("nextButton")[0];

// the function that handles fading out image, changing image, and fading in
function showImage(i) {
    // fading out the image
    // imgElement.style.opacity = 0;
    
    // 300ms fade-out before changing
    setTimeout(() => {

        // changing the image
        imgElement.src = images[i];
        // fading in the new image
        imgElement.style.opacity = 1;
    }, 300); 
}


// Automatically change image every 3 seconds
setInterval(() => {
    // change to next image
    index = (index + 1) % images.length;
    console.log("current index:", index);
    
    // to display it
    showImage(index);

}, 3000);

// making next button change to next image
nextButtton.addEventListener("click", () => {
    index = (index + 1) % images.length;
    showImage(index);
    // console.log(index);
})

// making previous button change to previous image
prevButtton.addEventListener("click", () => {
    index = (index - 1) % images.length;
    showImage(index);
    // console.log(index);
})



})


// let index = 0;
// for ( let i = 0; i < 10; i++) {
// index = (index + 1) % images.length;
// console.log(index);
// }