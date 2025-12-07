let repeller;
function setup() {

  createCanvas(400, 400);
  repeller = new Repeller(width / 2, height / 2);
}

function draw() {
  background(220);
  repeller.show();
}
