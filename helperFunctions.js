function HelperFunctions() {
    var clearButton = select("#clearButton");

    // Check if the mouse is within the canvas boundaries
    this.mousePressOnCanvas = function(canvas) {
        if (mouseX > canvas.elt.offsetLeft &&
            mouseX < (canvas.elt.offsetLeft + canvas.width) &&
            mouseY > canvas.elt.offsetTop &&
            mouseY < (canvas.elt.offsetTop + canvas.height)
        ) {
            return true;
        }
        return false;
    };

    // Event handler for clear button
    clearButton.mouseClicked(function() {
        // Clear the canvas
        background(255);

        // Clear all tools' images, texts, or brush strokes if they have a clear method
        for (var i = 0; i < toolbox.tools.length; i++) {
            if (typeof toolbox.tools[i].clearImages === 'function') {
                toolbox.tools[i].clearImages();
            }
            if (typeof toolbox.tools[i].clearTexts === 'function') {
                toolbox.tools[i].clearTexts();
            }
            if (typeof toolbox.tools[i].clearBrushStrokes === 'function') {
                toolbox.tools[i].clearBrushStrokes();
            }
            if (toolbox.selectedTool && toolbox.selectedTool.name === "editableShapeTool") {
                toolbox.selectedTool.clear();
            }
        }

        // Ensure canvas state is updated
        loadPixels();
    });

    // Save image button event handler
    select("#saveImageButton").mouseClicked(function() {
        saveCanvas('my_drawing', 'png');
    });
 
}
