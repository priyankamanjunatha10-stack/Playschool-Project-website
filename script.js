// ===============================
// PRELOADER
// ===============================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 1500);
    }

});

// ===============================
// JOIN BUTTON
// ===============================

function joinSchool() {

    alert(
        "🎉 Thank you for choosing Little Stars Playschool!\n\nAdmissions Team will contact you soon."
    );

}

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const section = document.querySelector(this.getAttribute("href"));

        if(section){

            section.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ===============================
// HERO IMAGE ANIMATION
// ===============================

const heroImage = document.querySelector(".hero-right img");

if(heroImage){

setInterval(()=>{

heroImage.style.transform="translateY(-10px)";

setTimeout(()=>{

heroImage.style.transform="translateY(0px)";

},1000);

},2000);

}

// ===============================
// BUTTON EFFECT
// ===============================

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

});

// ===============================
// CONSOLE MESSAGE
// ===============================

console.log("Little Stars Playschool Website Loaded Successfully ❤️");
