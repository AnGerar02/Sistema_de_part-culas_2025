let particulas = [];
let fondo;
let boomSound;

function preload() {
  fondo = loadImage("FONDO.jpg");
  boomSound = loadSound("fireworks.wav");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  noStroke();
}

function draw() {
  background(0);
  image(fondo, 0, 0, width, height);

  for (let i = 0; i < particulas.length - 1; i++) {
    noFill();
    stroke(random(200, 255), random(40, 180), random(0, 20), 100);
    line(
      particulas[i].pos.x,
      particulas[i].pos.y,
      particulas[i + 1].pos.x,
      particulas[i + 1].pos.y
    );
  }
  blendMode(ADD);

  for (let i = particulas.length - 1; i >= 0; i--) {
    particulas[i].update();
    particulas[i].display();

    if (particulas[i].estaMuerta) {
      particulas.splice(i, 1);
    }
  }

  blendMode(BLEND);
}

function mouseClicked() {
  explosion(mouseX, mouseY);
}

function explosion(x, y) {
  if (boomSound.isPlaying()) boomSound.stop();
  boomSound.play();

  for (let i = 0; i < random(60, 120); i++) {
    particulas.push(new Particula(x, y));
  }
}
