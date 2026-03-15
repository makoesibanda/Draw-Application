function Toolbox() {
    var self = this;
    this.tools = [];
    this.selectedTool = null;

    // Creating and style the message box dynamically
    var messageBox = document.createElement('div');
    messageBox.id = 'messageBox';
    messageBox.style.display = 'none'; // Initially hidden
    messageBox.style.position = 'fixed';
    messageBox.style.top = '10px';
    messageBox.style.left = '50%';
    messageBox.style.transform = 'translateX(-50%)';
    messageBox.style.backgroundColor = '#fff';
    messageBox.style.border = '1px solid #000';
    messageBox.style.padding = '10px';
    messageBox.style.zIndex = '1000';
	messageBox.style.marginTop = '2em';
    document.body.appendChild(messageBox);

    var messageMap = {
        "Rectangle": "Draw then Right-click the shape to drag it. Don't click elsewhere after drawing!",
        "Circle": "Draw then Right-click the shape to drag it. Don't click elsewhere after drawing!",
        "Rectangular Prism": "Draw then Right-click the shape to drag it. Don't click elsewhere after drawing!",
        "cylinder": "Draw then Right-click the shape to drag it. Don't click elsewhere after drawing!"
    };

    var toolbarItemClick = function() {
        // Remove any existing borders
        selectAll(".sideBarItem").forEach(item => item.style('border', '0'));

        var toolName = this.id().split("sideBarItem")[0];
        self.selectTool(toolName);

        // Call loadPixels to ensure most recent changes are saved
        loadPixels();
    };

    var addToolIcon = function(icon, name) {
        var sideBarItem = createDiv("<img src='" + icon + "'></div>");
        sideBarItem.class('sideBarItem');
        sideBarItem.id(name + "sideBarItem");
        sideBarItem.parent('sidebar');
        sideBarItem.mouseClicked(toolbarItemClick);
    };

    this.addTool = function(tool) {
        if (!tool.icon || !tool.name) {
            console.error("Tool must have both 'icon' and 'name' properties.");
            return;
        }
        this.tools.push(tool);
        addToolIcon(tool.icon, tool.name);
        if (!this.selectedTool) {
            this.selectTool(tool.name);
        }
    };

    this.selectTool = function(toolName) {
        this.tools.forEach(tool => {
            if (tool.name === toolName) {
                if (this.selectedTool && this.selectedTool.unselectTool) {
                    this.selectedTool.unselectTool();
                }
                this.selectedTool = tool;
                select("#" + toolName + "sideBarItem").style("border", "2px solid blue");

                if (tool.populateOptions) {
                    tool.populateOptions();
                }

                // Show or hide the message box with the appropriate message
                if (messageMap[tool.name]) {
                    messageBox.textContent = messageMap[tool.name];
                    messageBox.style.display = 'block';
                } else {
                    messageBox.style.display = 'none';
                }
            }
        });
    };
}
