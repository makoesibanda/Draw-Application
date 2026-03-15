function Cylinder() {
    this.icon = "assets/cylinder.jpg";
    this.name = "cylinder";  

    var startMouseX = -1; // Starting x position of mouse
    var startMouseY = -1; // Starting y position of mouse
    var drawing = false; // To track if we are drawing
    var dragging = false; // To track if we are dragging
    var cylinderX, cylinderY, cylinderRadius, cylinderHeight; // Cylinder properties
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
        if (mouseIsPressed && mouseButton === LEFT && isMouseInsideArea()) {
            if (startMouseX == -1) {
                startMouseX = mouseX; // Set starting x position
                startMouseY = mouseY; // Set starting y position
                drawing = true; // We are drawing now
                loadPixels(); // Save the current state of the canvas
            } else {
                updatePixels(); // Update the canvas to the last saved state
                cylinderX = startMouseX;
                cylinderY = startMouseY;
                cylinderRadius = Math.abs(mouseX - startMouseX) / 2; // Calculate radius
                cylinderHeight = Math.abs(mouseY - startMouseY); // Calculate height

                // Ensure the cylinder stays within bounds
                cylinderX = constrain(cylinderX, areaX1 + cylinderRadius, areaX2 - cylinderRadius);
                cylinderY = constrain(cylinderY, areaY1, areaY2 - cylinderHeight);

                drawCylinder(cylinderX, cylinderY, cylinderRadius, cylinderHeight); // Draw cylinder
            }
        } else if (drawing) {
            drawing = false; // We stop drawing
            startMouseX = -1; // Reset starting positions
            startMouseY = -1;
        }

        // Dragging functionality
        if (mouseIsPressed && mouseButton === RIGHT && isMouseInsideArea()) {
            if (!dragging) {
                if (mouseX > cylinderX - cylinderRadius && mouseX < cylinderX + cylinderRadius &&
                    mouseY > cylinderY && mouseY < cylinderY + cylinderHeight) {
                    dragging = true;
                    originalFillColor = getFill();
                    originalStrokeColor = getStroke();
                }
            } else {
                var deltaX = mouseX - pmouseX;
                var deltaY = mouseY - pmouseY;
                var newCylinderX = cylinderX + deltaX;
                var newCylinderY = cylinderY + deltaY;

                // Ensure the cylinder stays within bounds
                newCylinderX = constrain(newCylinderX, areaX1 + cylinderRadius, areaX2 - cylinderRadius);
                newCylinderY = constrain(newCylinderY, areaY1, areaY2 - cylinderHeight);

                cylinderX = newCylinderX;
                cylinderY = newCylinderY;
                updatePixels();

                // Highlight the cylinder while dragging
                fill(255); // Set fill color to white
                stroke(0); // Set stroke color to black
                strokeWeight(1); // Set stroke weight to 1
                drawingContext.setLineDash([5, 5]); // Set dotted line
                drawCylinder(cylinderX, cylinderY, cylinderRadius, cylinderHeight);
                drawingContext.setLineDash([]); // Reset to solid line
            }
        } else {
            if (dragging) {
                fill(originalFillColor);
                // Set stroke color based on fill color
                if (originalFillColor === 'rgb(0, 0, 0)') { // Check if fill is black
                    stroke(255); // Set stroke to white
                } else {
                    stroke(originalStrokeColor); // Use original stroke color
                }
                updatePixels();
                drawCylinder(cylinderX, cylinderY, cylinderRadius, cylinderHeight);
            }
            dragging = false;
        }
    };

    // Function to draw a cylinder
    function drawCylinder(x, y, radius, height) {
        fill(getFill()); // Set fill color from the color picker
        // Set stroke color based on fill color
        if (drawingContext.fillStyle === 'rgb(0, 0, 0)') { // Check if fill is black
            stroke(255); // Set stroke to white
        } else {
            stroke(192, 192, 192); // Set stroke color to gray
        }
        strokeWeight(1);
        rect(x - radius, y, radius * 2, height); // Draw rectangle for cylinder body
        ellipse(x, y, radius * 2, radius); // Draw top ellipse
        ellipse(x, y + height, radius * 2, radius); // Draw bottom ellipse
    }

    // Helper functions to get current fill and stroke colors
    function getFill() {
        return drawingContext.fillStyle;
    }

    function getStroke() {
        return drawingContext.strokeStyle;
    }

    function isMouseInsideArea() {
        return mouseX > areaX1 && mouseX < areaX2 && mouseY > areaY1 && mouseY < areaY2;
    }
}
