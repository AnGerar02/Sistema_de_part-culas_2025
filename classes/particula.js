class Particula {
  constructor(_x, _y) {
    this.pos = createVector(_x, _y);

    this.vel = p5.Vector.random2D();
    this.vel.setMag(random(0.5, 2));

    this.tVida = int(random(100, 500));
    this.tVidaInicial = this.tVida;
    this.estaMuerta = false;
    this.diam = random(10, 30);

    this.velAngular = random(-0.1, 0.1);

    this.c = color(random(450, 550), random(50, 100), random(0, 390));

    console.log("Estooooy vivo!");
  }

  update() {
    if (!this.estaMuerta) {
      this.pos.add(this.vel);
      this.vel.rotate(random(this.velAngular));
      this.tVida -= 1;
    }

    if (this.tVida <= 0 && !this.estaMuerta) {
      console.log("Estooooy muerto!");
      this.estaMuerta = true;
    }
  }

  display() {
    fill(this.c);
    noStroke();

    this.diamFinal = map(this.tVida, this.tVidaInicial, 0, this.diam, 0);

    circle(this.pos.x, this.pos.y, this.diamFinal);
  }
}
