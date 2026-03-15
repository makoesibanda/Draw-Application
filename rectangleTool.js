function RectangleTool() {
    this.icon = "assets/rectangle.jpg"; // tool icon
    this.name = "Rectangle"; // tool name

    var startMouseX = -1; // starting x position of mouse
    var startMouseY = -1; // starting y position of mouse
    var drawing = false; // to track if we are drawing
    var dragging = false; // to track if we are dragging
    var rectX, rectY, rectWidth, rectHeight; // rectangle properties
    var originalFillColor, originalStrokeColor; // to store original colors

    // Restricted drawing area centered on the canvas
    var areaWidth = width * 0.85;
    var areaHeight = height * 0.90;
    var centerX = width / 2;
    var centerY = height / 2;
    var areaX1 = centerX - areaWidth / 2;
    var areaY1 = centerY - areaHeight / 2;
    var areaX2 = centerX + areaWidth / 2;
    var areaY2 = centerY + areaHeight / 2;

    this.draw = function() {
        if (mouseIsPressed && mouseButton === LEFT && isMouseInsideArea()) {
            // First time mouse is pressed
            if (startMouseX == -1) {
                startMouseX = mouseX; // Set starting x position
                startMouseY = mouseY; // Set starting y position
                drawing = true; // We are drawing now
                loadPixels(); // Save the current state of the canvas
            } else {
                // Update the canvas to the last saved state
                updatePixels();
                rectX = startMouseX;
                rectY = startMouseY;
                rectWidth = mouseX - startMouseX;
                rectHeight = mouseY - startMouseY;

                // Ensure the rectangle stays within bounds
                rectX = constrain(rectX, areaX1, areaX2 - rectWidth);
                rectY = constrain(rectY, areaY1, areaY2 - rectHeight);

                rect(rectX, rectY, rectWidth, rectHeight); // Draw rectangle
            }
        } else if (drawing) {
            // When the mouse is released
            drawing = false; // We stop drawing
            // Reset starting positions
            startMouseX = -1;
            startMouseY = -1;
        }

        // Dragging functionality
        if (mouseIsPressed && mouseButton === RIGHT && isMouseInsideArea()) {
            if (!dragging) {
                // Check if the mouse is inside the rectangle
                if (mouseX > rectX && mouseX < rectX + rectWidth &&
                    mouseY > rectY && mouseY < rectY + rectHeight) {
                    dragging = true;
                    // Store original colors
                    originalFillColor = getFill();
                    originalStrokeColor = getStroke();
                }
            } else {
                // Update rectangle position
                var deltaX = mouseX - pmouseX;
                var deltaY = mouseY - pmouseY;
                var newRectX = rectX + deltaX;
                var newRectY = rectY + deltaY;

                // Ensure the rectangle stays within bounds
                newRectX = constrain(newRectX, areaX1, areaX2 - rectWidth);
                newRectY = constrain(newRectY, areaY1, areaY2 - rectHeight);

                rectX = newRectX;
                rectY = newRectY;
                updatePixels();

                // Highlight the rectangle while dragging
                fill(255); // Set fill color to white
                stroke(0); // Set stroke color to black
                strokeWeight(1); // Set stroke weight to 1
                drawingContext.setLineDash([5, 5]); // Set dotted line
                rect(rectX, rectY, rectWidth, rectHeight);
                drawingContext.setLineDash([]); // Reset to solid line
            }
        } else {
            if (dragging) {
                // Reset to original colors after dragging
                fill(originalFillColor);
                stroke(originalStrokeColor);
                updatePixels();
                rect(rectX, rectY, rectWidth, rectHeight);
            }
            dragging = false;
        }
    };

    // Helper functions to get current fill and stroke colors
    function getFill() {
        return drawingContext.fillStyle;
    }

    function getStroke() {
        return drawingContext.strokeStyle;
    }

    function isMouseInsideArea() {
        return mouseX > areaX1 && mouseX < areaX2 &&
               mouseY > areaY1 && mouseY < areaY2;
    }
}
