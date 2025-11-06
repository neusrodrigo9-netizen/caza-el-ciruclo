let x = 200;
let y = 150;
let r = 30; // radio
let score = 0;
let startTime = 0;
let gameOver = false;
let pausa = false;
let dificil = false;
let glowPhase = 0;

function setup() {
  // Crear canvas dentro del contenedor
  let canvas = createCanvas(400, 300);
  canvas.parent('canvas-container');
  moveCircle();
  startTime = millis();

  textAlign(CENTER, CENTER);
  textFont('Helvetica');
}

function draw() {
  background(255, 255, 255, 30);
  fill(0, 60, 120, 200);
  stroke(0, 120, 255, 150);
  strokeWeight(2);
  rect(0, 0, width, height, 20);

  textSize(18);
  fill(0, 0, 128);
  noStroke();

  if (pausa) {
    textSize(20);
    fill(0, 60, 120);
    text("⏸ PAUSA (P para seguir)", width/2, height/2 - 20);
    textSize(14);
    text(dificil ? "Modo: DIFÍCIL (D)" : "Modo: NORMAL (D)", width/2, height/2 + 20);
    return;
  }

  // Tiempo y puntos
  let t = timeLeft();
  if (t === 0) gameOver = true;
  
  
  fill(255);
  textSize(18);
  textAlign(LEFT, CENTER);
  text("⏱ Tiempo: " + nf(t, 2), 10, 24);
  text("🎯 Puntos: " + score, 10, 48);
  textSize(14);
  text(dificil ? "Modo: DIFÍCIL (D)" : "Modo: NORMAL (D)", 10, 68);

  // Círculo con estilo de la caja
  if (!gameOver) {
    fill(0, 191, 255, 200);
    stroke(0, 120, 255);
    strokeWeight(3);
    circle(x, y, r * 2);
  }

  // Fin del juego
  if (gameOver) {
    
    textAlign(CENTER, CENTER);
    textSize(24);
    fill(255);
    text("🏁 ¡FIN! Puntos: " + score, width/2, height/2);
  }
}

function moveCircle() {
  x = random(r, width - r);
  y = random(r, height - r);
}

function mousePressed() {
  if (gameOver || pausa) return;
  let d = dist(mouseX, mouseY, x, y);
  if (d < r) {
    r = max(10, r - 2);
    score++;
    moveCircle();
  }
}

function timeLeft() {
  let total = dificil ? 20 : 30;
  let elapsed = int((millis() - startTime) / 1000);
  return max(0, total - elapsed);
}

function keyPressed() {
  if (key === 'R' || key === 'r') {
    score = 0;
    gameOver = false;
    startTime = millis();
    moveCircle();
    r = 30;
  }
  if (key === 'P' || key === 'p') pausa = !pausa;
  if (key === 'D' || key === 'd') {
    dificil = !dificil;
    startTime = millis();
  }
}




