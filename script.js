// // alert('jhi')

// function lightOn() {
//     document.body.style.backgroundColor = " #051622";
//     document.body.style.color = "white";
// }

// function lightOff() {
//     document.body.style.backgroundColor = "white";
//     document.body.style.color = "black";
// }


// // script.js me

// // page load hone par color set karo localStorage se
// window.addEventListener("DOMContentLoaded", () => {
//     const savedBg = localStorage.getItem("bgColor");
//     const savedColor = localStorage.getItem("textColor");

//     if (savedBg && savedColor) {
//         document.body.style.backgroundColor = savedBg;
//         document.body.style.color = savedColor;
//     } else {
//         // default color set karo agar localStorage empty ho
//         document.body.style.backgroundColor = "white";
//         document.body.style.color = " #051622";
//         localStorage.setItem("bgColor", "white");
//         localStorage.setItem("textColor", " #051622");
//     }
// });

// function lightOn() {
//     document.body.style.backgroundColor = " #051622";
//     document.body.style.color = "white";

//     // localStorage update karo
//     localStorage.setItem("bgColor", " #051622");
//     localStorage.setItem("textColor", "white");
// }

// function lightOff() {
//     document.body.style.backgroundColor = "white";
//     document.body.style.color = "black";

//     // localStorage update karo
//     localStorage.setItem("bgColor", "white");
//     localStorage.setItem("textColor", " #051622");
// }


// window.addEventListener("DOMContentLoaded", () => {
//     const savedBg = localStorage.getItem("bgColor");
//     const savedColor = localStorage.getItem("textColor");

//     const navbar = document.querySelector(".navbar");

//     if (savedBg && savedColor) {
//         document.body.style.backgroundColor = savedBg;
//         document.body.style.color = savedColor;
//         navbar.style.backgroundColor = savedBg;
//     }
// });


// // alert('hi')
// Load saved colors and background image on page load
window.addEventListener("DOMContentLoaded", () => {
    const savedBgColor = localStorage.getItem("bgColor");
    const savedTextColor = localStorage.getItem("textColor");
    const savedBgImage = localStorage.getItem("bgImage");

    if (savedBgColor && savedTextColor) {
        document.body.style.backgroundColor = savedBgColor;
        document.body.style.color = savedTextColor;
    }

    if (savedBgImage) {
        document.body.style.backgroundImage = `url(${savedBgImage})`;
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundRepeat = "no-repeat";
    }
});

// Dark mode
function lightOn() {
    document.body.style.backgroundColor = "#051622";
    document.body.style.color = "white";
    document.body.style.backgroundImage = "url('./images/bgg.png')"; // <-- Dark background image
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";

    // Save to localStorage
    localStorage.setItem("bgColor", "#051622");
    localStorage.setItem("textColor", "white");
    localStorage.setItem("bgImage", "./images/dark-bgg.jpg");
}

// Light mode
function lightOff() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    document.body.style.backgroundImage = "url('./images/1.png')"; // <-- Light background image
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundRepeat = "no-repeat";

    // Save to localStorage
    localStorage.setItem("bgColor", "white");
    localStorage.setItem("textColor", "black");
    localStorage.setItem("bgImage", "./images/1.png");
}




// let name = "hoorain";
// let fullName = "shahid"
// alert(name +" " + fullName);

let name = prompt('please enter your name...');
alert('welcome'+" "+ name);


function showName() {
  let name = document.getElementById("username").value;
  document.getElementById("logo").innerHTML = 'WElcome' + " " + name;
}
