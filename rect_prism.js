function Rect_prism() {
    this.icon = "assets/rectangular_prism.jpg"; // tool icon
    this.name = "Rectangular Prism"; // tool name

    var startX = -1;
    var startY = -1;
    var drawing = false;
    var dragging = false;
    var rectX, rectY, rectWidth, rectHeight;
    var originalFillColor, originalStrokeColor;

    var areaWidth = width * 0.85;
    var areaHeight = height * 0.90;
    var centerX = width / 2;
    var centerY = height / 2;
    var areaX1 = centerX - areaWidth / 2;
    var areaY1 = centerY - areaHeight / 2;
    var areaX2 = centerX + areaWidth / 2;
    var areaY2 = centerY + areaHeight / 2;

    this.draw = function() {
        // If the left mouse button is pressed
        if (mouseIsPressed && mouseButton === LEFT && isMouseInsideArea()) {
            if (startX == -1 && startY == -1) {
                startX = mouseX;
                startY = mouseY;
                drawing = true;
                loadPixels(); // Save the current state of the canvas
            } else if (drawing && !dragging) {
                updatePixels(); // Update the canvas to the last saved state
                rectX = Math.min(startX, mouseX);
                rectY = Math.min(startY, mouseY);
                rectWidth = Math.abs(mouseX - startX);
                rectHeight = Math.abs(mouseY - startY);

                // Ensure the rectangular prism stays within bounds
                if (isRectInsideArea(rectX, rectY, rectWidth, rectHeight)) {
                    drawRectPrism(rectX, rectY, rectWidth, rectHeight);
                }
            }
        } else if (drawing) {
            startX = -1;
            startY = -1;
            drawing = false;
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
                if (isRectInsideArea(newRectX, newRectY, rectWidth, rectHeight)) {
                    rectX = newRectX;
                    rectY = newRectY;
                    // Clear the canvas and redraw the rectangle in the new position
                    updatePixels();

                    // Highlight the rectangle while dragging
                    fill(255); // Set fill color to white
                    stroke(0); // Set stroke color to black
                    strokeWeight(1); // Set stroke weight to 1
                    drawingContext.setLineDash([5, 5]); // Set dotted line
                    drawRectPrism(rectX, rectY, rectWidth, rectHeight);
                    drawingContext.setLineDash([]); // Reset to solid line
                }
            }
        } else {
            if (dragging) {
                // Reset to original colors after dragging
                fill(originalFillColor);
                stroke(0); // Ensure stroke is always black
                updatePixels();
                drawRectPrism(rectX, rectY, rectWidth, rectHeight);
            }
            dragging = false;
        }
    };

    function drawRectPrism(x, y, w, h) {
        // Draw the three visible surfaces of the rectangular prism
        // Set the fill color from the color picker
        fill(getFill());
        stroke(192, 192, 192); // Stroke color is always gray

        // Front face
        rect(x, y, w, h);

        // Top face
        beginShape();
        vertex(x, y);
        vertex(x + w * 0.5, y - h * 0.5);
        vertex(x + w + w * 0.5, y - h * 0.5);
        vertex(x + w, y);
        endShape(CLOSE);

        // Side face
        beginShape();
        vertex(x + w, y);
        vertex(x + w + w * 0.5, y - h * 0.5);
        vertex(x + w + w * 0.5, y - h * 0.5 + h);
        vertex(x + w, y + h);
        endShape(CLOSE);
    }

    function getFill() {
        return drawingContext.fillStyle;
    }

    function getStroke() {
        return drawingContext.strokeStyle;
    }

    function isMouseInsideArea() {
        return mouseX > areaX1 && mouseX < areaX2 && mouseY > areaY1 && mouseY < areaY2;
    }

    function isRectInsideArea(x, y, w, h) {
        return (x > areaX1 && x + w < areaX2 && y > areaY1 && y + h < areaY2);
    }
}
