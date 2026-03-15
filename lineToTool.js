function LineToTool(){
	// Setting the icon and name for the LineTo tool
	this.icon = "assets/lineTo.jpg";
	this.name = "LineTo";
  
	//   the restricted drawing area (80% of the canvas size)
	var areaWidth = width * 0.8;
	var areaHeight = height * 0.8;
	var centerX = width / 2;
	var centerY = height / 2;
	var areaX1 = centerX - areaWidth / 2;
	var areaY1 = centerY - areaHeight / 2;
	var areaX2 = centerX + areaWidth / 2;
	var areaY2 = centerY + areaHeight / 2;
  
	// Initializing starting mouse positions
	var startMouseX = -1;
	var startMouseY = -1;
	var drawing = false;
  
	this.draw = function(){
	  // Check if the mouse is pressed and within the restricted area
	  if(mouseIsPressed && isMouseInsideArea()){
		// If starting positions are not yet set (first time the mouse is pressed),
		// set them to the current mouse position
		if(startMouseX == -1){
		  startMouseX = mouseX;
		  startMouseY = mouseY;
		  drawing = true;// Set drawing state to true
		  // Save the current pixel state of the canvas
		  loadPixels();
		}
		// If starting positions are already set, update the canvas to draw a line
		else{
		  updatePixels();
		  line(startMouseX, startMouseY, mouseX, mouseY);
		}
	  } else if(drawing){
		drawing = false;
		startMouseX = -1;
		startMouseY = -1;
	  }
	};
  
	function isMouseInsideArea(){
	  return mouseX > areaX1 && mouseX < areaX2 && mouseY > areaY1 && mouseY < areaY2;
	}
  }