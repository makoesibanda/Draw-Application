// editableShapeTool.js

function editableShapeTool() {
  this.name = "editableShapeTool";
  this.icon = "assets/editableShape.jpg";
  var editMode = false;
  var currentShape = [];
  var editButton;
  var finishButton;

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
    // Create buttons only once
    if (!editButton) {
      editButton = select('#editButton');
      finishButton = select('#finishButton');
      editButton.mousePressed(toggleEditMode);
      finishButton.mousePressed(finishShape);
    }

    updatePixels(); // Ensure canvas is updated to reflect any changes
    stroke(getStroke()); // Set stroke color to the selected color
    fill(getFill()); // Set fill color to the selected color

    if (mouseIsPressed && mouseButton === LEFT && !isMouseOverButton() && isMouseInsideArea()) {
      if (!editMode) {
        // Add vertices to the shape
        currentShape.push({ x: mouseX, y: mouseY });
      } else {
        // Edit vertices of the shape
        for (var i = 0; i < currentShape.length; i++) {
          if (dist(currentShape[i].x, currentShape[i].y, mouseX, mouseY) < 15) {
            currentShape[i].x = mouseX;
            currentShape[i].y = mouseY;
          }
        }
      }
    }

    noFill(); // Ensure no fill is applied to the shape
    beginShape();
    for (var i = 0; i < currentShape.length; i++) {
      vertex(currentShape[i].x, currentShape[i].y);
      if (editMode) {
        fill('blue'); // Highlight vertices in blue when in edit mode
        ellipse(currentShape[i].x, currentShape[i].y, 10);
        noFill(); // Ensure no fill is applied to the shape
      }
    }
    endShape();

    // Show/hide the finish button based on the edit mode
    if (editMode) {
      finishButton.hide();
    } else {
      finishButton.show();
    }
  };

  function toggleEditMode() {
    editMode = !editMode;
    editButton.html(editMode ? "Add Vertices" : "Edit Shape");
    if (editMode) {
      finishButton.hide(); // Hide the finish button when switching to edit mode
    } else {
      finishButton.show(); // Show the finish button when switching back from edit mode
    }
  }

  function finishShape() {
    editMode = false;
    editButton.html("Edit Shape");
    loadPixels(); // Load current canvas pixels
    currentShape = []; // Clear the current shape
    finishButton.show(); // Ensure the finish button is shown after finishing the shape
  }

  function isMouseOverButton() {
    return (
      (mouseX > editButton.elt.offsetLeft && mouseX < editButton.elt.offsetLeft + editButton.width) &&
      (mouseY > editButton.elt.offsetTop && mouseY < editButton.elt.offsetTop + editButton.height)
    ) ||
    (
      (mouseX > finishButton.elt.offsetLeft && mouseX < finishButton.elt.offsetLeft + finishButton.width) &&
      (mouseY > finishButton.elt.offsetTop && mouseY < finishButton.elt.offsetTop + finishButton.height)
    );
  }

  function isMouseInsideArea() {
    return mouseX > areaX1 && mouseX < areaX2 && mouseY > areaY1 && mouseY < areaY2;
  }

  this.clear = function() {
     
    currentShape = [];
    
  };
}

// Helper functions to get current fill and stroke colors
function getFill() {
  return drawingContext.fillStyle;
}

function getStroke() {
  return drawingContext.strokeStyle;
}
