/* global AFRAME, TORPEDO_SPEED, TORPEDO_MARGIN */

AFRAME.registerComponent('fire', {

    schema: {
      boxDistance: {type: 'number'}
    },
   
    init: function () {
      this.el.addEventListener('fire', this.fire.bind(this));
      this.direction = {x: 0, y: 0, z: -1}; // Default forward direction
      this.isMoving = false;
      this.startPosition = {x: 0, y: 0, z: 0}; // Store starting position
    },
   
    fire: function(event) {
      if (!this.el.getAttribute('visible')) {
        // Get the camera
        let camera = document.getElementById('camera');
        let cameraPosition = camera.getAttribute('position');
        let boxPosition = event.detail.boxPosition;
        
        // Set torpedo position to camera position
        this.startPosition.x = cameraPosition.x;
        this.startPosition.y = cameraPosition.y;
        this.startPosition.z = cameraPosition.z;
        
        this.el.setAttribute('position', {
          x: this.startPosition.x,
          y: this.startPosition.y,
          z: this.startPosition.z
        });
        
        // Calculate direction vector from camera to box
        this.direction.x = boxPosition.x - cameraPosition.x;
        this.direction.y = boxPosition.y - cameraPosition.y;
        this.direction.z = boxPosition.z - cameraPosition.z;
        
        // Normalize the direction vector
        let length = Math.sqrt(
          this.direction.x * this.direction.x +
          this.direction.y * this.direction.y +
          this.direction.z * this.direction.z
        );
        this.direction.x /= length;
        this.direction.y /= length;
        this.direction.z /= length;
        
        // Calculate distance from camera to box
        this.data.boxDistance = length;
        this.boxPosition = boxPosition;
        
        // Make torpedo visible and start moving
        this.el.setAttribute('visible', true);
        this.isMoving = true;
      }
    },
   
    tick: function(time, timeDelta) {
      if (this.el.getAttribute('visible') && this.isMoving) {
        let pos = this.el.getAttribute('position');
        
        // Move torpedo in the direction the camera is looking
        pos.x += this.direction.x * timeDelta * TORPEDO_SPEED / 1000.0;
        pos.y += this.direction.y * timeDelta * TORPEDO_SPEED / 1000.0;
        pos.z += this.direction.z * timeDelta * TORPEDO_SPEED / 1000.0;
        
        this.el.setAttribute('position', pos);
        
        // Check if torpedo has gone past the box
        let currentDistance = this.getDx(pos, this.startPosition); // Distance from starting position
        if (currentDistance > this.data.boxDistance + TORPEDO_MARGIN) {
          // Torpedo went past the box, make it disappear
          this.el.setAttribute('visible', false);
          this.isMoving = false;
        }
      }
    },
    
    getDx: function(vec3, origin) {
      origin = origin || {x: 0, y: 0, z: 0};
      let dx = vec3.x - origin.x;
      let dy = vec3.y - origin.y;
      let dz = vec3.z - origin.z;
      return Math.sqrt(dx*dx + dy*dy + dz*dz);
    }

});
  

