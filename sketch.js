let particles = [];
let colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'];

function setup() {
  // CANVAS OF BACKGROUND
  createCanvas(800, 600);
  background(255);
  
  // DRAW GEOMETRIC MOSAIC
  drawGeometricMosaic();
}

function draw() {
  // WARNING: THIS DONT CLEAN BACKGROUND, U NEED TO UPDATE SCREEN
  
  // BLEND MODE TO BE TRANSPARENT INK
  blendMode(MULTIPLY); 
  
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].display();
    
    // REMOVE SOME PARTICLES
    if (particles[i].isFinished()) {
      particles.splice(i, 1);
    }
  }
  
  // BACK TO NORMAL MODE
  blendMode(BLEND);
}

// BACKGROUND
function drawGeometricMosaic() {
  let size = 60;
  noStroke();
  
  for (let x = 0; x < width; x += size) {
    for (let y = 0; y < height; y += size) {
      fill(random(colors));
      
      let chance = random();
      if (chance < 0.4) {
        // TRIANGLE TYPE 1
        triangle(x, y, x + size, y, x, y + size);
        fill(random(colors));
        triangle(x + size, y, x + size, y + size, x, y + size);
      } else if (chance < 0.7) {
        // TRIANGLE TYPE 2
        triangle(x, y, x + size, y + size, x + size, y);
        fill(random(colors));
        triangle(x, y, x, y + size, x + size, y + size);
      } else {
        // SIMPLE SQUARE
        rect(x, y, size, size);
      }
    }
  }
}

// THIS FUNCTION WAS CALLED BY p5.js
function mousePressed() {
  createSplash(mouseX, mouseY);
}

// MOBILE SUPORT
function touchStarted() {
  createSplash(mouseX, mouseY);
  return false; // DONT SCROLLS IN PHONE
}

function createSplash(x, y) {
  let splashColor = color(random(colors));
  // CREATE A EXPLOSION OF WATERCOLOR INK
  for (let i = 0; i < 40; i++) {
    particles.push(new Droplet(x, y, splashColor));
  }
}

class Droplet {
  constructor(x, y, col) {
    this.pos = createVector(x, y);
    this.vel = p5.Vector.random2D().mult(random(0.5, 3.5));
    this.alpha = random(40, 90); // INITIAL TRANSPARENT
    this.color = col;
    this.size = random(15, 45);
    this.decay = random(0.3, 0.7); // DECAY
  }

  update() {
    this.pos.add(this.vel);
    this.vel.mult(0.96); // INK SPREADING
    this.alpha -= this.decay;
    this.size += 0.2; // INK SPREADING SLIGHTY
  }

  display() {
    noStroke();
    let c = color(red(this.color), green(this.color), blue(this.color), this.alpha);
    fill(c);
    ellipse(this.pos.x, this.pos.y, this.size);
  }

  isFinished() {
    return this.alpha <= 0;
  }
}