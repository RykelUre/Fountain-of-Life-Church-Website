/*script.js*/

const newButton = document.getElementById("newB");
if (newButton) {
    newButton.addEventListener("click", function() {
        window.location.href = "new.html";
    });
}

const upButton = document.querySelector(".littleUButton");

if (upButton) {
    upButton.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: "smooth" })
    });
}


