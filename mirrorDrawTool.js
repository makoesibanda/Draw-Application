// mirrorDrawTool.js
function mirrorDrawTool() {
    this.name = "mirrorDraw";
    this.icon = "assets/mirrorDraw.jpg";

    // Which axis is being mirrored (x or y) x is default
    this.axis = "x";
    // Line of symmetry is halfway across the screen
    this.lineOfSymmetry = width / 2;

    // Store the tool instance for access inside event handlers
    var self = this;

    // Where was the mouse on the last time draw was called.
    // Set it to -1 to begin with
    var previousMouseX = -1;
    var previousMouseY = -1;

    // Mouse coordinates for the other side of the Line of symmetry.
    var previousOppositeMouseX = -1;
    var previousOppositeMouseY = -1;

    //   the restricted drawing area  centered on the canvas
    var areaWidth = width *0.85;
    var areaHeight = height * 0.90;
    var centerX = width / 2;
    var centerY = height / 2;
    var areaX1 = centerX - areaWidth / 2;
    var areaY1 = centerY - areaHeight / 2;
    var areaX2 = centerX + areaWidth / 2;
    var areaY2 = centerY + areaHeight / 2;

    this.draw = function() {
        // Display the last saved state of pixels
        updatePixels();

        // Do the drawing if the mouse is pressed and within the area
        if (mouseIsPressed && isMouseInsideArea()) {
            // If the previous values are -1, set them to the current mouse location
            // and mirrored positions
            if (previousMouseX == -1) {
                previousMouseX = mouseX;
                previousMouseY = mouseY;
                previousOppositeMouseX = this.calculateOpposite(mouseX, "x");
                previousOppositeMouseY = this.calculateOpposite(mouseY, "y");
            }

            // If there are values in the previous locations,
            // draw lines between them and the current positions
            else {
                line(previousMouseX, previousMouseY, mouseX, mouseY);
                previousMouseX = mouseX;
                previousMouseY = mouseY;

                // Draw mirrored lines on the other side of the line of symmetry
                var oX = this.calculateOpposite(mouseX, "x");
                var oY = this.calculateOpposite(mouseY, "y");
                line(previousOppositeMouseX, previousOppositeMouseY, oX, oY);
                previousOppositeMouseX = oX;
                previousOppositeMouseY = oY;
            }
        }
        // If the mouse isn't pressed, reset the previous values to -1
        else {
            previousMouseX = -1;
            previousMouseY = -1;
            previousOppositeMouseX = -1;
            previousOppositeMouseY = -1;
        }

        // After drawing, save the pixel state
        loadPixels();

        // Push the drawing state to set stroke weight and color
        push();
        strokeWeight(3);
        stroke("red");
        // Draw the line of symmetry
        if (this.axis == "x") {
            line(width / 2, 0, width / 2, height);
        } else {
            line(0, height / 2, width, height / 2);
        }
        // Return to the original stroke settings
        pop();
    };

    // Calculate an opposite coordinate the other side of the symmetry line.
    this.calculateOpposite = function(n, a) {
        // If the axis isn't the one being mirrored, return the same value
        if (a != this.axis) {
            return n;
        }

        // If n is less than the line of symmetry, return a coordinate
        // that is far greater than the line of symmetry by the distance from
        // n to that line.
        if (n < this.lineOfSymmetry) {
            return this.lineOfSymmetry + (this.lineOfSymmetry - n);
        }

        // Otherwise, return a coordinate that is smaller than the line of symmetry
        // by the distance between it and n.
        else {
            return this.lineOfSymmetry - (n - this.lineOfSymmetry);
        }
    };

    // Helper function to check if the mouse is inside the restricted area
    function isMouseInsideArea() {
        return mouseX > areaX1 && mouseX < areaX2 && mouseY > areaY1 && mouseY < areaY2;
    }

    // When the tool is deselected, update the pixels to just show the drawing and
    // hide the line of symmetry. Also clear options
    this.unselectTool = function() {
        updatePixels();
        // Clear options
        select(".options").html("");
    };

    // Adds a button and click handler to the options area. When clicked
    // toggle the line of symmetry between horizontal to vertical
    this.populateOptions = function() {
        select(".options").html("<button id='directionButton'>Make Horizontal</button>");
        // Click handler
        select("#directionButton").mouseClicked(function() {
            var button = select("#" + this.elt.id);
            if (self.axis == "x") {
                self.axis = "y";
                self.lineOfSymmetry = height / 2;
                button.html('Make Vertical');
            } else {
                self.axis = "x";
                self.lineOfSymmetry = width / 2;
                button.html('Make Horizontal');
            }
        });
    };
}
