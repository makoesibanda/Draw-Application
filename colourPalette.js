function ColourPalette() {
  this.selectedColour = "#000000";
  this.transparent = false;

  var self = this;
  var transparencyCheckbox = createCheckbox('Transparent', false);

  var colourChange = function(event) {
      var c;
      if (event) {
          c = event.target.value;
          self.transparent = false; // Untick "Transparent" checkbox
          transparencyCheckbox.checked(false);
      } else {
          c = self.selectedColour;
      }
      self.selectedColour = c;
      if (self.transparent) {
          fill(255, 255, 255, 0); // Set fill to transparent
          stroke(0); // Set stroke to black
      } else {
          fill(c);
          stroke(c);
      }
  };

  this.setupColorPicker = function() {
      var colorPicker = createInput("", "color");
      colorPicker.value(this.selectedColour);
      colorPicker.style("width", "40px");
      colorPicker.changed(colourChange);

      var label = createElement('label', 'PICK COLOR');
      label.style('font-weight', 'bold');
      label.style('margin-right', '10px');

      transparencyCheckbox.changed(function() {
          self.transparent = this.checked();
          if (self.transparent) {
              self.selectedColour = "#FFFFFF00"; // Update selected color to transparent
              colourChange(); // Call colourChange to update fill and stroke
          }
      });

      select(".colourPalette").child(label);
      select(".colourPalette").child(colorPicker);
      select(".colourPalette").child(transparencyCheckbox);
  };

  this.setupColorPicker();
}
