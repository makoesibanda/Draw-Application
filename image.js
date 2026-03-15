function ImageInsertTool() {
    this.icon = "assets/imageInsert.jpg"; // tool icon
    this.name = "cv Image Insert"; // tool name
    var img; // Variable to store the selected image
    var imgX, imgY; // Position where the image will be placed
    var imgWidth, imgHeight;  
    var placing = false;  
    var dragging = false; 
    var images = []; // Store images in an array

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
         
        for (var i = 0; i < images.length; i++) {
            image(images[i].img, images[i].imgX, images[i].imgY, images[i].imgWidth, images[i].imgHeight);
        }

        if (img) {
            if (placing) {
                // Update image position based on mouse cursor
                imgX = mouseX - imgWidth / 2;
                imgY = mouseY - imgHeight / 2;

                // Constrain the image within the drawing area
                imgX = constrain(imgX, areaX1, areaX2 - imgWidth);
                imgY = constrain(imgY, areaY1, areaY2 - imgHeight);

                // Update the canvas to the last saved state
                updatePixels();

                // Draw the current image being placed
                image(img, imgX, imgY, imgWidth, imgHeight);
            }

            if (mouseIsPressed && placing) {
                dragging = true; // Start dragging the image
            }
            
            if (!mouseIsPressed && dragging) {
                // Place the image on mouse release
                placing = false;
                dragging = false;
                images.push({ img: img, imgX: imgX, imgY: imgY, imgWidth: imgWidth, imgHeight: imgHeight });
                img = null;  
            }
        }
    };

    // Open file picker when the tool is selected
    this.populateOptions = function() {
        var input = createFileInput(handleFile);
        input.elt.accept = 'image/*'; // Only accept image files
        input.elt.click();   
    };

    // Handle the selected file
    function handleFile(file) {
        if (file.type === 'image') {
            img = loadImage(file.data, function() {
                imgWidth = 150; 
                imgHeight = img.height * (150 / img.width); // Adjust height according to aspect ratio
                // Initialize the image position based on mouse position
                imgX = mouseX - imgWidth / 2;
                imgY = mouseY - imgHeight / 2;
                placing = true; // Begin the placement process
                loadPixels(); // Save the current state of the canvas
            });
        }
    }

    // Clear all images
    this.clearImages = function() {
        images = [];
    }

    // Check if the mouse is inside the drawing area
    function isMouseInsideArea() {
        return mouseX > areaX1 && mouseX < areaX2 && mouseY > areaY1 && mouseY < areaY2;
    }
}
