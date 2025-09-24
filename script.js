// Get elements from the page
const storyText = document.getElementById("story");
const storyImage = document.getElementById("storyImage");
const showImageBtn = document.getElementById("showImage");
const revealEndingBtn = document.getElementById("revealEnding");

// Event 1: When user clicks "See the picture"
showImageBtn.addEventListener("click", () => {
  // Show spooky image
  storyImage.src = "creeper.jpeg"; 
  storyImage.style.display = "block";
});

// Event 2: When user clicks "Reveal the truth"
revealEndingBtn.addEventListener("click", () => {
  // Update story text to second sentence
  storyText.textContent = "I live alone.";
  // Optional: change image to creepier version
  storyImage.src = "i-live-alone.jpeg";
});
