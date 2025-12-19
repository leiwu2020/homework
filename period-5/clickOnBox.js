/* global AFRAME */

AFRAME.registerComponent('click-on-box', {

  init: function () {
    // Listen for mouse click events (full click: mousedown + mouseup)
    this.sceneEl = this.el.sceneEl;
    this.sceneEl.addEventListener('mousedown', this.onMouseDown.bind(this));
    this.sceneEl.addEventListener('mouseup', this.onMouseUp.bind(this));
    this.mouseDownOnBox = false; // Track if mousedown happened while looking at box
  },
  
  isLookingAtBox: function() {
    // Check if currently looking at the box via raycaster
    let box = document.getElementById('box');
    let cursor = this.sceneEl.querySelector('[raycaster]');
    
    if (cursor && cursor.components.raycaster) {
      let intersections = cursor.components.raycaster.intersections || [];
      return intersections.some(function(intersection) {
        return intersection.object && intersection.object.el === box;
      });
    }
    return false;
  },
  
  onMouseDown: function(evt) {
    // Track if mousedown happened while looking at the box
    this.mouseDownOnBox = this.isLookingAtBox();
  },
  
  onMouseUp: function(evt) {
    // Only fire if:
    // 1. Mousedown happened while looking at box
    // 2. Mouseup happens while still looking at box
    if (this.mouseDownOnBox && this.isLookingAtBox()) {
      this.fireTorpedo();
    }
    this.mouseDownOnBox = false; // Reset for next click
  },

  fireTorpedo: function() {
    // Get a reference to the torpedo and emit the 'fire' event
    let box = document.getElementById('box');
    let torpedo = document.getElementById('torpedo');
    let boxPosition = box.getAttribute('position');
    torpedo.emit('fire', {boxPosition: boxPosition});
  }
});

