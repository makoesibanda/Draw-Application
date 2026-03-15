// SprayCanTool.js
function SprayCanTool() {
    this.name = "sprayCanTool";
    this.icon = "assets/sprayCan.jpg";
    this.points = 50;
    this.spread = 10;
  
    //the restricted drawing area (80% of the canvas size)
    var areaWidth = width * 0.8;
    var areaHeight = height * 0.8;
    var centerX = width / 2;
    var centerY = height / 2;
    var areaX1 = centerX - areaWidth / 2;
    var areaY1 = centerY - areaHeight / 2;
    var areaX2 = centerX + areaWidth / 2;
    var areaY2 = centerY + areaHeight / 2;
  
    this.draw = function() {
      // If the mouse is pressed, paint on the canvas
      if (mouseIsPressed && isMouseInsideArea()) {
        for (var i = 0; i < this.points; i++) {
          point(
            random(mouseX - this.spread, mouseX + this.spread),
            random(mouseY - this.spread, mouseY + this.spread)
          );
        }
      }
    };
  
    function isMouseInsideArea() {
      return mouseX > areaX1 && mouseX < areaX2 && mouseY > areaY1 && mouseY < areaY2;
    }
  }