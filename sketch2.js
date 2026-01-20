function setup() {
  console.log("setup called");
  let p5Canvas = document.getElementById("p5Canvas");
  console.log("p5Canvas size:", p5Canvas.clientWidth, p5Canvas.clientHeight);
  let canvas = createCanvas(400, 400);
  canvas.parent("p5Canvas");
  background(220);
}

function draw() {
  ellipse(width / 2, height / 2, 100, 100);
}