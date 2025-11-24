let sp = [];

function setup() {
  angleMode(DEGREES);
  createCanvas(windowWidth, windowHeight);
  np = new Particula(width / 2, height / 2);
  console.log(" vector: " + np.vel);
  console.log("magnitud: " + np.vel.mag());
}

function draw() {
  background(50, 50);
  for (const [index, particula] of sp.entries()) {
    particula.update();
    particula.display();
    if (particula.estaMuerta) {
      sp.splice(index, 1);
      console.log("n particulas:" + sp.length);
    }
  }

  let np = new Particula(mouseX, mouseY);
  sp.push(np);
}

function mouseClicked() {
  let np = new Particula(mouseX, mouseY);
  sp.push(np);

  console.log("n particulas:" + sp.length);
}
