// Global variables to store the toolbox, color palette, and helper functions
var toolbox = null;
var colourP = null;
var helpers = null;

function setup() {
    // Create a canvas within the 'content' div from index.html
    var canvasContainer = select('#content');
    var c = createCanvas(canvasContainer.size().width, canvasContainer.size().height);
    c.parent("content");

    // Initialize helper functions and color palette
    helpers = new HelperFunctions();
    colourP = new ColourPalette();

    // Initialize the toolbox and add tools to it
    toolbox = new Toolbox();

    toolbox.addTool(new FreehandTool());
    toolbox.addTool(new TextBoxTool());
    toolbox.addTool(new LineToTool());
    toolbox.addTool(new SprayCanTool());
    toolbox.addTool(new mirrorDrawTool());
    toolbox.addTool(new editableShapeTool());
    toolbox.addTool(new eraser());
    toolbox.addTool(new ImageInsertTool());
    toolbox.addTool(new RectangleTool());    
    toolbox.addTool(new CircleTool());
    toolbox.addTool(new Cylinder());
    toolbox.addTool(new Rect_prism());

    // Set the initial background color
    background(255);
}

function draw() {
    // Set the fill color based on the selected tool
    if (toolbox.selectedTool.name === "eraser") {
        fill(255);
        noStroke();
    } else {
        fill(colourP.selectedColour);
    }

    // Call the draw method of the currently selected tool
    if (toolbox.selectedTool.hasOwnProperty("draw")) {
        toolbox.selectedTool.draw();
    } else {
        alert("The selected tool does not have a draw method!");
    }
}
