const button= document.getElementById("FishButton");
const openModalLink = document.getElementById("openModalLink");

// Initialize click counter variable
let clickCount = 0;

button.addEventListener("click", function() {
    clickCount++;
    alert("You got a fish! Total clicks: " + clickCount);
    
    // Check if the user reached 20 clicks
    if (clickCount == 5) {
        console.log("This works");
        window.location.href ="https://not-wren.github.io/idlefihinggameendingsunbeam/";
        openModalLink.classList.add("visible");
    }
});




     
