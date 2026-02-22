
// Typing Effect
const text = ["Java Programmer" ];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){
    if(count === text.length){
        count = 0;
    }
    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".typing").textContent = letter;
    if(letter.length === currentText.length){
        count++;
        index = 0;
    }
    setTimeout(type, 150);
})();


// Scroll Reveal
window.addEventListener("scroll", function(){
    document.querySelectorAll(".reveal").forEach(function(element){
        let position = element.getBoundingClientRect().top;
        let screenPosition = window.innerHeight / 1.2;

        if(position < screenPosition){
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
});