// eraser.js

function eraser() {
    // Set the icon and name for the eraser tool
    this.name = "eraser";
    this.icon = "assets/eraser.jpg";
     
    // Define the draw function
    this.draw = function() {
        if (mouseIsPressed) {
            fill(255); // Set the fill to the background color or transparent
            noStroke(); // No outline for the eraser
            for (var i = 0; i < 2; i++) {
                ellipse(mouseX, mouseY, 10);  
            }
        }
    };
}
