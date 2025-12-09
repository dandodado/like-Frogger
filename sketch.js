let repeller;
let emitter;
function setup() {

  createCanvas(800, 800);
  repeller = new Repeller(width / 2 , 200);
  emitter = new Emitter(width / 2, height - 100);
}

function draw() {
  background(220);
  repeller.show();
  emitter.addParticle();
  emitter.run();
   let gravity = createVector(0, 0.1);
  //emitter.applyForce(gravity);
  repeller.applyForce(gravity);
  emitter.applyForceObject(repeller);
  repeller.update();

}
