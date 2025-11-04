
const navbarMenu = document.querySelector(".navbar .links")
const menuBtn = document.querySelector(".menu-btn")
const hideMenuBtn = navbarMenu.querySelector(".close-btn")
const overlay = document.querySelector(".sidebar-overlay");
const showPopupBtn = document.querySelector(".login-btn")
const formPopup = document.querySelector(".form-popup");
const hidePopupBtn = document.querySelector(".form-popup .close-btn")
const loginSignupLink = document.querySelectorAll(".form-box .bottom-link a");


//show mobile menu
menuBtn.addEventListener("click", () => {
    navbarMenu.classList.toggle("show-menu");
     
})



//hide mobile menu 
hideMenuBtn.addEventListener("click", () => menuBtn.click())

//show form popup
showPopupBtn.addEventListener("click", () => {
    document.body.classList.toggle("show-popup");
})

overlay.addEventListener("click", () => {
  navbarMenu.classList.remove("show-menu");
});

hidePopupBtn.addEventListener("click", () => showPopupBtn.click());

//hide form popup
loginSignupLink.forEach(Link => {
    Link.addEventListener("click", (e) => {
        e.preventDefault();
        formPopup.classList[Link.id === "signup-link" ? 'add' : 'remove']("show-signup");
        
    })
})





// Forget password feature
const forgetPassLink = document.querySelector(".forget-pass");
const backToLoginLink = document.querySelector("#back-to-login");

// Show forget password form
forgetPassLink.addEventListener("click", (e) => {
    e.preventDefault();
    formPopup.classList.add("show-forget-pass");
});

// Go back to login form
backToLoginLink.addEventListener("click", (e) => {
    e.preventDefault();
    formPopup.classList.remove("show-forget-pass");
});


// ===== SIDENAV OVERLAY CONTROL =====
menuBtn.addEventListener("click", () => {
  overlay.classList.toggle("active");
});

hideMenuBtn.addEventListener("click", () => {
  overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
  navbarMenu.classList.remove("show-menu");
  overlay.classList.remove("active");
});

