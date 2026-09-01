let cursor_video = document.querySelector(".cursor-video-container");
let hero_section_1 = document.querySelector(".hero-section1");

hero_section_1.addEventListener("mousemove" , (e) => {
    cursor_video.style.top = `${e.clientY}px`
    cursor_video.style.left = `${e.clientX}px`
})

// Fixed the spelling of "mouseenter"
hero_section_1.addEventListener("mouseenter" , () =>{
    cursor_video.style.opacity = "1";
})
hero_section_1.addEventListener("mouseleave" , () =>{
    cursor_video.style.opacity = "0";
})


let dark_item = document.querySelector("#darkmode-btn");
let isdark = false;

dark_item.addEventListener("click", () => {
    console.log("Dark mode clicked!"); // Your debug tool will work now!
    
    // 1. Flip the state
    isdark = !isdark;
    
    // 2. Add or remove the matching CSS class
    if (isdark) {
        document.body.classList.add("dark-mode");
        dark_item.innerHTML = "LIGHT MODE";
    } else {
        document.body.classList.remove("dark-mode");
        dark_item.innerHTML = "DARK MODE";
    }
});


let menu_btn = document.querySelector("#menu-btn");
let menu_overlay = document.querySelector(".menu-overlay");
let ismenuopen = false;

menu_btn.addEventListener("click", () => {
    console.log("menu-btn-clicked");
    
    // 1. FIXED: Spelled the variable correctly on both sides
    ismenuopen = !ismenuopen;

    // 2. FIXED: Spelled the variable correctly here too
    if(ismenuopen){
        menu_btn.textContent = "CLOSE";
        // 3. FIXED: Removed the dot
        menu_overlay.classList.add("show");
    } else {
        menu_btn.textContent = "MENU";
        // 4. FIXED: Changed 'add' to 'remove', and removed the dot
        menu_overlay.classList.remove("show");
    }
});