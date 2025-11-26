class Particula {
  constructor(_x, _y) {
    this.pos = createVector(_x, _y);

    this.vel = p5.Vector.random2D();
    this.vel.setMag(random(2, 8));

    this.tVida = random(30, 70);
    this.vidaInicial = this.tVida;

    let r = random(200, 255);
    let g = random(40, 180);
    let b = random(0, 20);

    this.c = color(r, g, b, 255);

    this.diam = random(2, 6);
    this.estaMuerta = false;
  }

  update() {
    this.pos.add(this.vel);

    // esto eraaaaa como una gravedad ya que se está cayendo entonces como en el eje de las y positivo es hacia abajo va positivo y se suma el 0.03
    this.vel.y += 0.03;

    this.tVida--;
    if (this.tVida <= 0) this.estaMuerta = true;
  }

  display() {
    // este es solo para la transparenciaaaa por eso ocupamos this.c.setAlpha(alpha) que es para transparencia segun lo que me dijo la I.A
    let alpha = map(this.tVida, 0, this.vidaInicial, 0, 255);
    this.c.setAlpha(alpha);

    fill(this.c);

    // este es lo mismo que hace arriba pero ahora cambia con el tamaó
    let d = map(this.tVida, 0, this.vidaInicial, 0, this.diam);
    circle(this.pos.x, this.pos.y, d);
  }
}
