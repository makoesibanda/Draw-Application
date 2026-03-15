function CircleTool() {
    this.name = "Circle";
    this.icon = "assets/circle.jpg";

    var startX = -1;
    var startY = -1;
    var drawing = false; // To track if we are drawing
    var dragging = false; // To track if we are dragging
    var circleX, circleY, circleRadius; // Circle properties
    var originalFillColor, originalStrokeColor; // To store original colors

    // The restricted drawing area centered on the canvas
    var areaWidth = width * 0.85;
    var areaHeight = height * 0.90;
    var centerX = width / 2;
    var centerY = height / 2;
    var areaX1 = centerX - areaWidth / 2;
    var areaY1 = centerY - areaHeight / 2;
    var areaX2 = centerX + areaWidth / 2;
    var areaY2 = centerY + areaHeight / 2;

    this.draw = function() {
        // Drawing a circle
        if (mouseIsPressed && mouseButton === LEFT && isMouseInsideArea()) {
            if (startX === -1 && startY === -1) {
                startX = mouseX;
                startY = mouseY;
                drawing = true; // We are drawing now
                loadPixels(); // Save the current state of the canvas
            } else if (drawing && !dragging) {
                updatePixels(); // Update the canvas to the last saved state
                circleX = (startX + mouseX) / 2;
                circleY = (startY + mouseY) / 2;
                circleRadius = dist(startX, startY, mouseX, mouseY) / 2;

                // Ensure the circle stays within bounds
                if (isCircleInsideArea(circleX, circleY, circleRadius)) {
                    ellipse(circleX, circleY, circleRadius * 2, circleRadius * 2);
                }
            }
        } else if (drawing) {
            startX = -1;
            startY = -1;
            drawing = false; // We stop drawing
        }

        // Dragging functionality
        if (mouseIsPressed && mouseButton === RIGHT && isMouseInsideArea()) {
            if (!dragging) {
                // Check if the mouse is inside the circle
                if (dist(mouseX, mouseY, circleX, circleY) < circleRadius) {
                    dragging = true;
                    // Store original colors
                    originalFillColor = getFill();
                    originalStrokeColor = getStroke();
                }
            } else {
                // Update circle position
                var deltaX = mouseX - pmouseX;
                var deltaY = mouseY - pmouseY;
                var newCircleX = circleX + deltaX;
                var newCircleY = circleY + deltaY;

                // Ensure the circle stays within bounds
                if (isCircleInsideArea(newCircleX, newCircleY, circleRadius)) {
                    circleX = newCircleX;
                    circleY = newCircleY;
                    // Clear the canvas  
                    updatePixels();

                    // Highlight the circle while dragging
                    fill(255); // Set fill color to white
                    stroke(0); // Set stroke color to black
                    strokeWeight(1); // Set stroke weight to 1
                    drawingContext.setLineDash([5, 5]); // Set dotted line
                    ellipse(circleX, circleY, circleRadius * 2, circleRadius * 2);
                    drawingContext.setLineDash([]); // Reset to solid line
                }
            }
        } else {
            if (dragging) {
                // Reset to original colors after dragging
                fill(originalFillColor);
                stroke(originalStrokeColor);
                updatePixels();
                ellipse(circleX, circleY, circleRadius * 2, circleRadius * 2);
            }
            dragging = false;
        }
    };

    // Helper functions to get current fill and stroke colors
    function getFill() {
        return drawingContext.fillStyle || '#000000'; // Default to black if not set
    }

    function getStroke() {
        return drawingContext.strokeStyle || '#000000'; // Default to black if not set
    }

    function isMouseInsideArea() {
        return mouseX > areaX1 && mouseX < areaX2 && mouseY > areaY1 && mouseY < areaY2;
    }

    function isCircleInsideArea(x, y, radius) {
        return (x - radius > areaX1 && x + radius < areaX2 && y - radius > areaY1 && y + radius < areaY2);
    }
}
