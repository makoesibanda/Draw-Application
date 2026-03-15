// FreehandTool.js
function FreehandTool() {
    // Set an icon and a name for the object 
    this.icon = "assets/freehand.jpg";
    this.name = "freehand";

    // To smoothly draw, draw a line from the previous mouse location
    // to the current mouse location. These variables store
    // the locations from the last frame. They start at -1 because
    // drawing hasn't started yet.
    var previousMouseX = -1;
    var previousMouseY = -1;

    //  the restricted drawing area centered on the canvas
    var areaWidth = width *0.85;
    var areaHeight = height * 0.90;
    var centerX = width / 2;
    var centerY = height / 2;
    var areaX1 = centerX - areaWidth / 2;
    var areaY1 = centerY - areaHeight / 2;
    var areaX2 = centerX + areaWidth / 2;
    var areaY2 = centerY + areaHeight / 2;

    this.draw = function() {
        // If the mouse is pressed
        if (mouseIsPressed && isMouseInsideArea()) {
            // Check if previousX and previousY are -1. Set them to the current
            // mouse X and Y if they are.
            if (previousMouseX == -1) {
                previousMouseX = mouseX;
                previousMouseY = mouseY;
            }
            // If we already have values for previousX and Y, draw a line from 
            // there to the current mouse location
            else {
                line(previousMouseX, previousMouseY, mouseX, mouseY);
                previousMouseX = mouseX;
                previousMouseY = mouseY;
            }
        }
        // If the user has released the mouse, reset the previousMouse values 
        // back to -1.
        else {
            previousMouseX = -1;
            previousMouseY = -1;
        }
    };

    function isMouseInsideArea() {
        return mouseX > areaX1 && mouseX < areaX2 && mouseY > areaY1 && mouseY < areaY2;
    }
}
