class Repeller {
 constructor() {
    this.position = createVector(width /2, height / 2);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
    this.mass = 20;
  }
  update() {
  this.velocity.add(this.acceleration);
  this.position.add(this.velocity);
  this.acceleration.mult(0);
}

applyForce(force) {
  let f = force;;
  this.acceleration.add(f);
}

show() {
    ellipseMode(CENTER);
    strokeWeight(4);
    stroke(0);
      fill(101, 200);  
    ellipse(this.position.x, this.position.y, this.mass * 2, this.mass * 2);
  }








}