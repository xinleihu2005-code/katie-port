//background image
let backgd;

//array objects
let objects = [];

//bg file name
let backgdFile = "wax4.png";

async function setup() {
  createCanvas(637, 825);

  // Load the background image
  backgd = await loadImage(backgdFile);

  // Load all object images
  objects[0] = await loadImage("curtain4.png");
  objects[1] = await loadImage("plush4.png");
  objects[2] = await loadImage("bow4.png");
  objects[3] = await loadImage("chainstitch4.png");
  objects[4] = await loadImage("whitethread4.png");
  objects[5] = await loadImage("pins4.png");
  objects[6] = await loadImage("chain4.png");
  



  // Run draw() only once
  noLoop();
}



function draw() {
  background(637,825)
  image(backgd,0,0,width,height);

  //filter on top
   // Set the rectangle color
  fill(random(120,230), random(120,255), random(100,250),55);

  // Draw the rectangle
  noStroke();
  rect(0, 0, 637, 825);

 
//display 3 curtains with different heights
  for (let i = 0; i < 3; i++) {
    let x = -100;
    let y = random(-500, -100);

    image(objects[0], x, y);
  }

  
// vertical curtain rotated
for (let i = 0; i < 1; i++){
  
  let x = random(1000,1200); 
  let y = -50; 

  push();
  imageMode(CORNER)

  translate(x, y);  // Position to rotate around
  rotate(PI / 2);      // Rotate 90 degrees
  scale(1.2)
  image(objects[i], 0, 0);
  
  pop();
}

  
  // Randomly choose how many times to display the object
  let numObjects = floor(random(0,4)); //floor() generates whole numebrs, turns randon() into whole numebrs
    
  for (let i = 0; i < numObjects; i++){
    let x = 0;
    let y = i * 20;
    
    image(objects[3],x,y)
  }

  
 //Display chain
  // Display one object in a random corner
  let corner = floor(random(1,4));

  let x;
  let y;
  let angle;

 if (corner == 1) {
    x = 637;
    y = 0;        // Top-right
    angle = PI/2; 
  } 
  else if (corner == 2) {
    x = 0;
    y = 825;      // Bottom-left
    angle = - PI/2;
  } 
  else {
    x = 637;
    y = 825;     // Bottom-right
    angle = PI;
  }

  // Draw and rotate the object
  push();
  translate(x, y);
  rotate(angle);
  scale(0.75);
  imageMode(CORNER);
  image(objects[6], 0, 0);
  pop();


//Display pins
  let numObjects1 = floor(random(0,7));
  
  for (let i = 1; i < numObjects1; i++){
    let x = 75;
    let y = i * 75


    push();
    
    translate(x,y);
    scale(0.75);
    image(objects[5], 0, 0);

    pop();
  }

  
  
// Display object bow and plush.

  for (let i = 1; i < 3; i++) {
    
    // Choose a random horizontal position.
    let x = random(0, width - 300);

    // Choose a random vertical position.
    let y = random(100, height - 300);

    push()

    translate(x,y);
    
    scale(random(0.5, 1.5));

    // Display the current image at the random position.
    image(objects[i], 0, 0);

    pop()
  }
  
  //Display white threads
   for (let i = 0; i < 6; i++) {
    let x = random(-10,600);
    let y = random(300,700);

    image(objects[4], x, y);
  }

 
  
}

// Create a new composition when mouse is pressed
function mousePressed() {
  redraw();
}