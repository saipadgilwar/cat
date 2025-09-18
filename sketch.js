function setup() {
  createCanvas(400, 400);
  background(220);
}

function draw() {
  background(220);

  // Face
  fill(255, 204, 153);
  ellipse(200, 200, 200, 200); // head

  // Ears
  fill(255, 204, 153);
  triangle(120, 120, 160, 60, 200, 120); // left ear
  triangle(280, 120, 240, 60, 200, 120); // right ear

  // Eyes
  fill(0);
  ellipse(170, 190, 20, 30); // left eye
  ellipse(230, 190, 20, 30); // right eye

  // Nose
  fill(255, 100, 100);
  triangle(195, 220, 205, 220, 200, 230);

  // Mouth
  noFill();
  stroke(0);
  line(200, 230, 200, 240); // center
  arc(190, 240, 20, 20, 0, PI); // left smile
  arc(210, 240, 20, 20, 0, PI); // right smile

  // Whiskers
  line(140, 220, 180, 230);
  line(140, 230, 180, 235);
  line(140, 240, 180, 240);

  line(220, 230, 260, 220);
  line(220, 235, 260, 230);
  line(220, 240, 260, 240);
}
