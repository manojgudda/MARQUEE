console.log("Fetching something fun... 🚀");

fetch("https://dog.ceo/api/breeds/image/random")
  .then((res) => res.json())
  .then((data) => {
    console.log("Look at this good doggo! 🐶");
    
    // Create an image element
    const img = document.createElement('img');
    img.src = data.message; // The API returns the image URL inside 'message'
    
    // Add some fun styling to make it look like a widget
    img.style.width = '300px';
    img.style.borderRadius = '15px';
    img.style.boxShadow = '0 8px 16px rgba(0,0,0,0.5)';
    img.style.position = 'fixed';
    img.style.top = '20px';
    img.style.right = '20px';
    img.style.zIndex = '999999';
    img.style.transition = 'opacity 1s ease-out';
    
    // Attach the image to the webpage you are currently on
    document.body.appendChild(img);
    
    console.log("Check the top right of your screen!");
    
    // Make the doggo disappear after 5 seconds so we don't ruin the webpage
    setTimeout(() => {
        img.style.opacity = '0';
        setTimeout(() => {
            img.remove();
            console.log("Doggo went home! 👋");
        }, 1000); // Wait for the fade-out animation to finish
    }, 5000);
  })
  .catch((e) => {
    console.log("Aww, no dogs today:", e.message);
  });