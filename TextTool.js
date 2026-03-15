function TextBoxTool() {
    this.icon = "assets/texttool.png";
    this.name = "TextBoxTool";

    var inputBox;
    var textInput = ''; // Variable to store the input text
    var textX, textY; // Position where the text will be placed
    var placing = false; // Flag for placing the text
    var dragging = false; // Flag for dragging the text
    var currentColor = '#000000'; // Default color (black)
    var currentStrokeColor = '#000000'; // Default stroke color (black)
    var currentFont = 'Arial'; // Default font
    var currentSize = 16; // Default font size
    var texts = []; // Store text entries in an array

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
        // Draw all placed texts with their respective colors, fonts, sizes, and stroke colors
        for (var i = 0; i < texts.length; i++) {
            fill(texts[i].color);
            stroke(texts[i].strokeColor);
            textFont(texts[i].font);
            textSize(texts[i].size);
            text(texts[i].text, texts[i].textX, texts[i].textY);
        }

        if (placing) {
            // Update text position based on mouse cursor
            textX = mouseX;
            textY = mouseY;

            textX = constrain(textX, areaX1, areaX2);
            textY = constrain(textY, areaY1, areaY2);

            // Update the canvas to the last saved state
            updatePixels();

            fill(currentColor);
            stroke(currentStrokeColor);
            textFont(currentFont);
            textSize(currentSize);
            text(textInput, textX, textY);
        }

        if (mouseIsPressed && placing) {
            dragging = true; // Start dragging the text
        }

        if (!mouseIsPressed && dragging) {
            // Place the text on mouse release
            placing = false;
            dragging = false;
            texts.push({ 
                text: textInput, 
                textX: textX, 
                textY: textY, 
                color: currentColor, 
                strokeColor: currentStrokeColor,
                font: currentFont, 
                size: currentSize 
            });
            textInput = ''; // Clear the input text after placing
        }
    };

    // Show text input, color picker, stroke color picker, font picker, and size picker when the tool is selected
    this.populateOptions = function() {
        textInput = prompt("Enter your text:");
        if (textInput) {
            // Color selection
            var colorOptions = ['#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00']; // Black, Red, Green, Blue, Yellow
            var colorChoice = prompt("Select a color: 1. Black 2. Red 3. Green 4. Blue 5. Yellow", "1");
            currentColor = colorOptions[colorChoice - 1] || '#000000';

            // Stroke color selection
            var strokeColorChoice = prompt("Select a stroke color: 1. Black 2. Red 3. Green 4. Blue 5. Yellow", "1");
            currentStrokeColor = colorOptions[strokeColorChoice - 1] || '#000000';

            // Font selection
            var fontOptions = ['Arial', 'Courier', 'Georgia', 'Times New Roman', 'Verdana'];
            var fontChoice = prompt("Select a font: 1. Arial 2. Courier 3. Georgia 4. Times New Roman 5. Verdana", "1");
            currentFont = fontOptions[fontChoice - 1] || 'Arial';

            // Size selection
            var sizeOptions = { '1': 12, '2': 16, '3': 24 };
            var sizeChoice = prompt("Select a size: 1. Small 2. Medium 3. Large", "2");
            currentSize = sizeOptions[sizeChoice] || 16;

            // Initialize the text position based on mouse position
            textX = mouseX;
            textY = mouseY;
            placing = true; // Begin the placement process
            loadPixels(); // Save the current state of the canvas
        }
    };

    // Clear all texts
    this.clearTexts = function() {
        texts = [];
    };

    // Check if the mouse is inside the drawing area
    function isMouseInsideArea() {
        return mouseX > areaX1 && mouseX < areaX2 &&
               mouseY > areaY1 && mouseY < areaY2;
    }
}
