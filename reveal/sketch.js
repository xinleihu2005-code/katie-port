let slider, sliderM;
let syncing = false;
let ready = false;

let numWeeks = 14;
let table;

let wings = [];
let boba = [];

let anchorX = [0, 0.90, 0.91, 0.92, 0.92];
let anchorY = [0, 0.17, 0.42, 0.6, 0.34];

let topColor, bottomColor;
let gradientBG;
  //let myFont;

async function setup() {
  pixelDensity(1); // AI helped with debugging the loop issues i have been having
  createCanvas(windowWidth, windowHeight);
  frameRate(30);

  
  angleMode(DEGREES);
  imageMode(CORNER);


  
  //separation of boba order that I made myself into wings and antenna and then wings as the latenight orders
  // Load table's data
  table = await loadTable("orders.csv", ",","header");
  // Load wing images
  wings[1] = await loadImage("1time.PNG");
  wings[2] = await loadImage("2times.PNG");
  wings[3] = await loadImage("3times.PNG");
  wings[4] = await loadImage("4times.PNG");

  
  // myFont = await loadFont("beyondwonderland.ttf");
  
  // Load boba images
  boba[1] = await loadImage("boba1.PNG");
  
  boba[2] = await loadImage("boba2.PNG");


  // Reduce image resolution to improve performance

wings[1].resize(274, 0);
wings[2].resize(274, 0);
wings[3].resize(274, 0);
wings[4].resize(274, 0);

boba[1].resize(0, 197);
boba[2].resize(0, 197);
  // AI actaully did recommend resizing the images to this size so that it would display better and it won't cause as much trouble processing and running the program
  
  // Create timeline slider, slide fades the wings as the number goes up incrementally 
  slider = createSlider(1, numWeeks, 1, 0.25);
  slider.position(width*0.1, height*0.88);  
  slider.style('width', width*0.8 +'px');
  slider.style('accent-color','gray');
  
  topColor = color(0);
  bottomColor = color(0, 13, 88);


  sliderM = createSlider(1, numWeeks, 1, 0.25);
  sliderM.style('width', height*0.2 + 'px');
  sliderM.position(width* 0.95 - height * 0.14, height * 0.18);
  sliderM.style('accent-color', 'gray');
  sliderM.style("transform", "rotate(-90deg)");
  sliderM.style('background','transparent');
  sliderM.style('border','none')

  slider.input(()=>{
    if(syncing)return;
    syncing = true;
    sliderM.value(slider.value());
    syncing = false;
  });
  sliderM.input(()=>{
    if(syncing)return;
    syncing = true;
    slider.value(sliderM.value());
    syncing = false;
  });
  ready = true
  
  drawGradient(topColor, bottomColor);
  gradientBG = get(); // Save the gradient

}


//function drawGradient(c1, c2) {
  //for (let y = 0; y < height; y++) {
   // let amt = map(y, 0, height, 0, 1);
   // stroke(lerpColor(c1, c2, amt));
   // line(0, y, width, y);
 // }
//}
function drawGradient(c1, c2) {
  strokeWeight(4);

  for (let y = 0; y < height; y += 4) {
    let amt = map(y, 0, height, 0, 1);
    stroke(lerpColor(c1, c2, amt));
    line(0, y, width, y);
  }

  strokeWeight(1);
}


function draw() {
     background(gradientBG);
  
  let currentWeek = slider.value();
        let mutation = map(currentWeek, 1, numWeeks, 0, 1);/// It says there is redundancy calculating colors and increasing processing loads so i moved the calculation of wings up to here so theres less processing loads. 
    let leftColor = lerpColor(color(192, 225, 217),color(104, 255, 221), mutation);

  let rightColor = lerpColor(color(163, 182, 193), color(104, 200, 255),mutation);
  
  let bobaColor = lerpColor(color(207, 177, 153),color(249, 155, 73), mutation);
  
  let startColor = color(128);
  let endColor = color(223, 20, 55);

  let changeColor = map(currentWeek, 1, numWeeks, 0, 1);

  let sliderMColor = lerpColor(startColor, endColor, changeColor);
  let r = red(sliderMColor);
  let g = green(sliderMColor);
  let b = blue(sliderMColor);

  sliderM.style('accentColor', 'rgb(' + r + ',' + g + ',' + b +')');
  
  let glow = map(currentWeek, 1, 14, 0, 60);

  sliderM.style('box-shadow', '0 0 ' + glow + 'px red');
 
  push();
  
  // Shared attachment point
  translate(width / 2, height*0.44);
  scale(1.5)
  
  for (let i = 0; i < ceil(currentWeek); i++) {
    
    //separating the three columns into three different catagories 
    let myOrder = table.getNum(i, "myOrder");
    let bfOrder = table.getNum(i, "bfOrder");
    let bobaOrder = table.getNum(i, "bobaOrder");
    let totalOrders = myOrder + bfOrder + bobaOrder;
    
    // Smooth growth, the opacity is highest in the current week, the previous weeks are all fading with a less dramatic effect
    let growth = constrain(currentWeek - i, 0, 1);
  
    // Older images gradually fade
    let age = max(0, currentWeek - i - 1);
    let opacity;
    
    if (age===0){
      opacity=255;
    }else{  
      opacity = max(20, 100 * pow(0.8, age - 1));
    }
    
    // Spread wings upward and downward
    let movement = pow(totalOrders,1.2)*1.5;
    let speed = pow(totalOrders,2)*0.002;
    
    let noiseValue = noise(i * 10, frameCount * speed);

    let angle = map(noiseValue,0,1,-movement, movement)
 //let angle = random(-20,20); this created an interesting effect that I want to use to animate the butterfly
    // let radius = 40 + 25 * noise(
       // blob.seed,
       // angle,
       // frameCount * 0.01
      //); i will use the noise() taken from ref code exploding floatinf orbs

    // MY ORDERS ARE SHOWN AS LEFT WINGS

    if (myOrder > 0 && growth > 0) {

      let img = wings[myOrder];

      let w = img.width * growth;
      let h = img.height * growth; //the growth makes the image grow as the slider moves, and the height follows the growth of the w

      push();

      translate(-34, 0)
      rotate(angle);
      
      tint(red(leftColor), green(leftColor), blue(leftColor), opacity * growth);
      
      image(img, -w * anchorX[myOrder],  -h * anchorY[myOrder], w, h);
      
      pop();
    }
    
    // BOYFRIEND'S ORDERS SHOWN AS RIGHT WINGS
    
    if (bfOrder > 0 && growth > 0) {
      
      let img = wings[bfOrder];
      let w = img.width * growth;
      let h = img.height * growth; //better way of doing wings
      
      push();
      
      // Mirror the wings
      scale(-1, 1);
      translate(-26, 0) 
      rotate(angle);
      
     tint(red(rightColor), green(rightColor), blue(rightColor), opacity * growth);

      
      image(img,  -w * anchorX[bfOrder], -h * anchorY[bfOrder], w, h);
      
      pop();
    }

    
    // BOBA ORDERS ARE SHOWN AS THE BODY AND ANTENNAE
    if (bobaOrder > 0 && growth > 0) {
      let img = boba[bobaOrder];
     let w = img.width * growth;
      let h = img.height * growth;
      let offset = i * 2.57;
      
      push();
      
      
      if (bobaOrder === 1) {
        // Body extends downward
    tint(red(bobaColor), green(bobaColor), blue(bobaColor), opacity * growth);      
        image(img, -w / 2, -h * 0.22 + offset, w, h);
      } else {
        // Antennae extend upward
    tint(red(bobaColor), green(bobaColor), blue(bobaColor), opacity * growth);        
        image(img, -w / 2, -h * 0.88 - offset*2, w, h);
        
      }
      pop();
    }
  }
  
  pop();
  noTint();


  ///texts
  
  let week = ceil(currentWeek) - 1;


  textAlign(LEFT);
  textSize(24);
  noStroke();
  
  fill(255);
  text("Delivery Orders", width*0.08, height*0.07);
  
  fill(255);
  text("Fall 2026 Week " + (week+1), width*0.08, height*0.10);
  
    let totalMy = 0;
  let totalBoba = 0;
  let totalBF = 0;
  
  
  // order labels
  textAlign(LEFT);
  textSize(24);
  noStroke();
  
  fill(104, 255, 221);
  text("My Takeout Orders: " + table.getNum(week, "myOrder"), width * 0.08, height * 0.79);
  
  fill(249, 155, 73);
  text("My Boba Orders: " + table.getNum(week, "bobaOrder"), width * 0.08, height * 0.82);
  
  fill(104, 200, 255);
  
  text("Boyfriend Orders: " + table.getNum(week, "bfOrder"), width * 0.08, height * 0.85);

  
  textAlign(CENTER);
  textSize(20);
  fill(200);
  
  text('Best viewed at 50% page zoom on Chrome.Use Ctrl +/- to adjust. Refresh to update.', width/2, height * 0.96)

  
 for (let i = 0; i <= week; i++) {
    totalMy += table.getNum(i, "myOrder");
    totalBoba += table.getNum(i, "bobaOrder");
    totalBF += table.getNum(i, "bfOrder");
 }

 let total = totalMy + totalBoba + totalBF;
  fill(255);
  noStroke();
  textAlign(RIGHT);

  push();
  textFont("Pacifico");
  textStyle(ITALIC);
  fill(255);  
  textSize(28);
  
  text("The more orders there are,", width * 0.94, height * 0.75);
  text("The more monstrous,", width * 0.94, height * 0.78);
  text("Maybe thats kind of beautiful.", width * 0.94, height * 0.81);
  
  text("Total Orders: " + total, width * 0.94, height * 0.85);

  textSize(32);
  //textFont(myFont);
  text("Beautiful Monstrosity Meter", width * 0.94, height * 0.07);

  
  
  pop();
  
  
  fill(255);
  noStroke();
  textAlign(CENTER);
  
  textSize(16);
  
   for (let i = 1; i <= numWeeks; i++) {

    let x = map(i, 1, numWeeks,
              width * 0.1 + 8, width * 0.9 - 8);

    if (i === ceil(currentWeek)) {
      fill(93, 69, 255);
      circle(x, height * 0.92, 24);
  
    } else {
      fill(255);
      circle(x, height * 0.92, 10);
    }

   // text("Week " + i, x, height * 0.96);
  }
  fill(255);
textAlign(LEFT);
textSize(16);
text("FPS: " + round(frameRate()), 20, 30);
}