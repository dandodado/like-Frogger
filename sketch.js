let repeller;
let emitter;
function setup() {

  createCanvas(400, 400);
  repeller = new Repeller(width / 2, height / 2);
  emitter = new Emitter(width / 2, 60);
}

function draw() {
  background(220);
  repeller.show();
  emitter.addParticle();
  emitter.run();
   let gravity = createVector(0, 0.1);
  emitter.applyForce(gravity);
  emitter.applyForceObject(repeller);
  repeller.update();

}
