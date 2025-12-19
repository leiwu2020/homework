/* global AFRAME, BOX_SELECTED_COLOR, BOX_NOT_SELECTED_COLOR */

AFRAME.registerComponent('looking-at-box', {
   
    init: function () {
      this.isIntersected = false
      this.el.addEventListener('raycaster-intersected', this.intersected.bind(this))
      this.el.addEventListener('raycaster-intersected-cleared', this.intersectedCleared.bind(this))
    },
     
    intersected: function (evt) {
      if (!this.isIntersected) {
        this.isIntersected = true
        this.el.setAttribute('material', 'color', BOX_SELECTED_COLOR)
        console.log('Raycaster hit the box!');
      }
    },
    
    intersectedCleared: function (evt) {
      this.isIntersected = false
      this.el.setAttribute('material', 'color', BOX_NOT_SELECTED_COLOR)
      console.log('Raycaster moved off the box!');
    }
     
   });
   
   



