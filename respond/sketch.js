
//credits:
// disappearing orb: Original animation by Okazz
// Explosion particle code: Written by Ryker Rohlfing in conjunction with the embedded AI
//orb animation 
//all reference javascript code are stored in katie's collection as "ref code: [name]"

//orbs that move across and frozen circ les
let orbs = [];
//let particles = [];

let clicks = 0;
//maximum orbs that moves across the screen
let maxMoving = 20;

let colors = [
    '#F6B37F',
    '#F26284',
    '#7936FF',
    '#FFFFFF',
    '#69FFD8',
    '#001373',
];


// SETUP
function setup() {
  createCanvas(windowWidth, windowHeight);

  // Start with one moving orb
  orbs.push(new Orb());

  noStroke(); // everything doesn't have stoke
}


// DRAW
function draw() {
  background(255, 20); // White background with low opacity// Creates fading trails

  // Draw frozen orbs first
  for (let orb of orbs) {
    if (orb.frozen == true) {
      orb.update(); //////figure this out
      orb.display();
    }
  }

  // Move and draw unfrozen orbs
  for (let orb of orbs) {
    if (orb.frozen == false) {
      orb.move();
      orb.display();
    }
  }

  //EXPLOSION PARTICLES REFERENCE form clickable floating orbs
  // MOVE AND DRAW 
  //for (let i = particles.length - 1; i >= 0; i--) {

   // let particle = particles[i];

    // Update particle position
   // particle.x = particle.x + particle.vx;
   // particle.y = particle.y + particle.vy;

    // Gradually decrease particle opacity
    //particle.life = particle.life - 10;

    // Draw exploding particles
    //fill(87, 63, 209, particle.life);
    //circle(particle.x, particle.y, 20);

    // Remove particles when they disappear
    //if (particle.life <= 0) {
    //  particles.splice(i, 1);
   // }
 // }
}


// ORB CLASS defining the orbs, the color, saturation etc, and what it does
// REFERENCE: XXXXXXXX, chatGPT helped with defining and integrating the code into project concept especially, this portion was not taught in class
class Orb {

  constructor() {

    // Random size and vertical position
    this.size = random(150, 300);
    this.y = random(height);

    // Choose whether the orb moves left or right
    this.direction = random([-1, 1]);

    // Random movement speed
    this.speed = random(1, 3);

    // Start outside the screen
    if (this.direction == 1) {
      this.x = -this.size;
    } else {
      this.x = width + this.size;
    }

    // MOVING ORB COLORS

    // Outer circle: intense color
    this.outerColor = color(87, 63, 209, 100);

    // Inner circle: less intense color
    this.innerColor = color(225,220, 255,200);

    // Orb starts moving
    this.frozen = false;

    this.growth = 0;
    this.growthSpeed = random (1,5);

    //the colors in the array are randomized and the floor() rounds the numbers to a whole colorindex stores the resulting number to the orbs
    this.colorIndex = floor(random(colors.length));

    //picks a random color from the index and sets it as the base color
    this.baseColor = colors[this.colorIndex];

  }

  //REFERENCE FROM moving inner circles
  update() {
    // make expanding circle larger every frame
    this.growth = this.growth + this.growthSpeed;

    // When the colored circle fills the large circle
    if (this.growth >= this.size) {

     
      // Move to the next color
      this.baseColor = colors[this.colorIndex];
 
      // Start growing again
      this.growth = 0;

      this.colorIndex = this.colorIndex +1;

      
      // Go back to the first color after the last one
      if (this.colorIndex >= colors.length) {
        this.colorIndex = 0;
      }
    }
  }
  // MOVE ORB
  move() {

    // Update horizontal position
    this.x = this.x + this.speed * this.direction;

    // Reappear on opposite side of screen, the negative direction is the opposing side on the screen
    if (this.x > width + this.size) {
      this.x = -this.size;
    }

    if (this.x < -this.size) {
      this.x = width + this.size;
    }
  }


  // DISPLAY ORB
  display() {

    if (this.frozen == false) {

      // OUTER BLURRED EDGE, draw 5 transparent circles to create a soft glow around the orb // array function to do that
      for (let i = 5; i >= 1; i--) {

        // Each circle has a different diameter`
        let glowSize = this.size + i * 10;

        // Low opacity creates a soft edge
        let glowOpacity = 20;

        // Use the outer circle's RGB color
        fill(
          red(this.outerColor),
          green(this.outerColor),
          blue(this.outerColor),
          glowOpacity
        );

        circle(this.x, this.y, glowSize);
      }

      // OUTER CIRCLE
      for (let i = 5; i >= 1; i--) {

        // Each circle has a different diameter
        let glowSize = this.size/2 + i * 10;

        // Low opacity creates a soft edge
        let glowOpacity = 40;

        // Use the outer circle's RGB color
        fill(
          red(this.innerColor),
          green(this.innerColor),
          blue(this.innerColor),
          glowOpacity
        );
        circle(this.x, this.y, glowSize);

      }
    }else {

      // Save drawing settings
    push();

    // Move to the center of this circle
    translate(this.x, this.y);

    // Create a circular boundary
    // This prevents the growing circle from going outside// REFERENCED FROM disappearing orb
    drawingContext.beginPath();
    drawingContext.arc(0, 0, this.size / 2, 0, TWO_PI);
    drawingContext.clip();

    
    fill(this.baseColor);
    circle(0, 0, this.size);


    fill(colors[this.colorIndex]);
    circle(0, 0, this.growth);

    // Restore drawing settings
    pop();
  }
  }


  // CHECK IF MOUSE IS INSIDE ORB
  clicked() {

    // Calculate distance between mouse and orb center
    let dis = dist(mouseX, mouseY, this.x, this.y);

    // Return true if mouse is inside the circle
    return dis < this.size / 2;
  }


  // FREEZE ORB, what happens after you click an orb!!!!
  freeze() {

    // Stop moving
    this.frozen = true;

    //start the expanding animation from size 0
    this.growth = 0;

    this.colorIndex = floor(random(colors.length));

    //set the backgroundcolor
    this.baseColor = colors[this.colorIndex];

    //choose the next color for the expanding cirlce
    this.colorIndex = this.colorIndex +1;

    if (this.colorIndex >= colors.length) {
      this.colorIndex = 0;
    }
  }
}

// someone suggested explosion, but explosion removed bc I dont like how it looks
// EXPLOSION FUNCTION
//function explode(x, y) {

  // Create 20 particles
  //for (let i = 0; i < 20; i++) {

    // Choose a random direction
   // let angle = random(TWO_PI);

    // Choose a random speed
   // let speed = random(1, 6);

    // Add a new particle to the array
   // particles.push({

      // Starting position
    //  x: x,
    //  y: y,

      // Horizontal and vertical velocities
     // vx: cos(angle) * speed,
    //  vy: sin(angle) * speed,

      // Starting opacity
    //  life: 255
   // });
  //}
//}


// MOUSE CLICK, only applied to the moving purple orbs!!!
function mousePressed() {

  // Check orbs from topmost to bottommost
  for (let i = orbs.length - 1; i >= 0; i--) {

    let orb = orbs[i];

    // Only allow clicking moving orbs
    if (orb.frozen == false && orb.clicked()) {

      // Create explosion at orb position
     // explode(orb.x, orb.y);

      // Freeze the clicked orb
      orb.freeze();

      // Count successful clicks
      clicks = clicks + 1;

      // Double the number of new orbs each click
      let newOrbs = pow(2, clicks);

      // Count how many orbs are currently moving
      let moving = 0;

      for (let other of orbs) {
        if (other.frozen == false) {
          moving++;
        }
      }

      // Limit moving orbs to 20
      newOrbs = min(newOrbs, maxMoving - moving);

      // Create new moving orbs
      for (let j = 0; j < newOrbs; j++) {
        orbs.push(new Orb());
      }

      // Reset when 98% of screen is covered
      if (checkCoverage() >= 0.98) {
        resetSketch();
      }

      // Only click one orb at a time
      break;
    }
  }
}


// CHECK SCREEN COVERAGE
function checkCoverage() {

  let covered = 0;
  let total = 0;

  // Check points every 20 pixels --> adjusted screen coverage to check every 300 pts for faster reset for user satisfaction.
  for (let x = 100; x < width; x += 300) {
    for (let y = 100; y < height; y += 300) {

      total++;

      // Check whether a frozen orb covers this point
      for (let orb of orbs) {

        if (orb.frozen == true) {

          let dis = dist(x, y, orb.x, orb.y);

          if (dis < orb.size / 2) {
            covered++;
            break;
          }
        }
      }
    }
  }

  // Return the percentage as a decimal
  return covered / total;
}


// RESET SKETCH
function resetSketch() {

  // Clear all orbs and particles
  orbs = [];
  //particles = [];

  // Reset click count
  clicks = 0;

  // Start again with one moving orb
  orbs.push(new Orb());
}


// RESIZE CANVAS
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
