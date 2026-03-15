function brushes() {
    this.icon = "assets/brushes.png";
    this.name = "brushes";
  
    var currentColor = '#000000'; // Default brush color (will be updated by getFill)
    var currentSize = 10; // Default brush size
    var brushStrokes = [];
    var isDrawing = false;

    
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
            if (!isDrawing) {
                isDrawing = true;
                brushStrokes = []; // Clear previous strokes
                loadPixels(); // Save the current state of the canvas
            }
            currentColor = getFill(); // Get the current fill color from the color picker

            // Draw the current brush stroke
            var brushX = mouseX;
            var brushY = mouseY;
            brushX = constrain(brushX, areaX1, areaX2); // Ensure brush stays within area
            brushY = constrain(brushY, areaY1, areaY2);

            // Calculate distance to draw solid line
            if (brushStrokes.length > 0) {
                var prevStroke = brushStrokes[brushStrokes.length - 1];
                var distance = dist(prevStroke.x, prevStroke.y, brushX, brushY);
                var step = currentSize / 2;

                for (var d = 0; d < distance; d += step) {
                    var lerpX = lerp(prevStroke.x, brushX, d / distance);
                    var lerpY = lerp(prevStroke.y, brushY, d / distance);
                    brushStrokes.push({ x: lerpX, y: lerpY, color: currentColor, size: currentSize });
                }
            } else {
                brushStrokes.push({ x: brushX, y: brushY, color: currentColor, size: currentSize });
            }

            updatePixels(); // Restore the canvas to the previous saved state
            for (var i = 0; i < brushStrokes.length; i++) {
                fill(brushStrokes[i].color);
                noStroke();
                ellipse(brushStrokes[i].x, brushStrokes[i].y, brushStrokes[i].size);
            }
        } else if (isDrawing) {
            isDrawing = false;
        }
    };

    this.populateOptions = function() {
        var sizeOptions = {
            "1": 5,    // Small
            "2": 10,   // Medium
            "3": 20,   // Large
            "4": 40    // Extra Large
        };
        var sizePrompt = "Select a brush size:\n1: Small\n2: Medium\n3: Large\n4: Extra Large";
        var sizeChoice = prompt(sizePrompt, "2");
        currentSize = sizeOptions[sizeChoice] || 10;
    };

    this.unselectTool = function() {
        currentColor = '#000000'; // Revert to default color
        currentSize = 10; // Revert to default size
    };

    // Function to check if the mouse is within the restricted drawing area
    function isMouseInsideArea() {
        return mouseX > areaX1 && mouseX < areaX2 && mouseY > areaY1 && mouseY < areaY2;
    }
}
