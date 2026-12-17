// Program transformasi geometri 2D - objek pesawat sederhana
// Kombinasi segitiga dan persegi panjang

let tx = 0, ty = 0;          // translasi
let rot = 0;                 // sudut rotasi (radian)
let sc = 1;                  // faktor skala
let flip = 1;                // 1 normal, -1 refleksi horizontal
let shear = 0;               // nilai shear horizontal

const SPEED   = 3.5;
const ROT_SPD = 0.045;
const SC_STEP = 0.05;
const SH_STEP = 0.06;
const SH_LIMIT = 0.7;

let propAngle = 0;           // animasi baling-baling

function setup() {
  createCanvas(920, 620);
  rectMode(CENTER);
  textFont('Segoe UI');
}

function draw() {
  background(18, 18, 28);
  drawBackground();

  // urutan transformasi: translate -> rotate -> scale -> shear
  push();
  translate(width / 2 + tx, height / 2 + ty);
  rotate(rot);
  scale(sc * flip, sc);
  applyMatrix(1, 0, shear, 1, 0, 0);

  drawPlane();
  pop();

  propAngle += 0.25;
  drawPanel();
}

function drawBackground() {
  // grid halus
  stroke(34, 34, 52);
  strokeWeight(1);
  for (let x = 0; x <= width; x += 46) line(x, 0, x, height);
  for (let y = 0; y <= height; y += 46) line(0, y, width, y);

  // garis tengah (acuan transformasi)
  stroke(60, 70, 110);
  strokeWeight(1.5);
  line(width / 2, 0, width / 2, height);
  line(0, height / 2, width, height / 2);
}

function drawPlane() {
  strokeWeight(2);
  stroke(20, 24, 40);

  // sayap atas - segitiga
  fill(70, 140, 220);
  triangle(-30, -18, 45, -18, 12, -85);

  // sayap bawah - segitiga
  fill(70, 140, 220);
  triangle(-30, 18, 45, 18, 12, 85);

  // ekor atas - segitiga
  fill(230, 180, 60);
  triangle(-95, -18, -58, -18, -82, -62);

  // ekor bawah - segitiga
  fill(230, 180, 60);
  triangle(-95, 18, -58, 18, -82, 58);

  // badan pesawat - persegi panjang
  fill(220, 230, 245);
  rect(0, 0, 180, 36, 4);

  // hidung - segitiga
  fill(220, 70, 70);
  triangle(90, -18, 90, 18, 138, 0);

  // kokpit - persegi panjang kecil
  fill(120, 200, 240);
  rect(58, -6, 22, 11, 2);

  // detail garis badan
  stroke(150, 160, 190);
  strokeWeight(1.2);
  line(-72, 0, 68, 0);

  // jendela penumpang - persegi panjang kecil berjajar
  fill(90, 140, 200);
  noStroke();
  for (let i = -55; i <= 35; i += 18) {
    rect(i, -3, 8, 8, 1.5);
  }

  // baling-baling depan - dua segitiga berputar
  push();
  translate(138, 0);
  rotate(propAngle);
  fill(180, 190, 210);
  stroke(20, 24, 40);
  strokeWeight(1.5);
  triangle(0, -4, 0, 4, 26, 0);
  triangle(0, -4, 0, 4, -26, 0);
  pop();
}

function drawPanel() {
  // panel info kiri atas
  noStroke();
  fill(10, 12, 20, 200);
  rect(20, 20, 250, 130, 8);

  fill(150, 200, 255);
  textSize(12);
  textAlign(LEFT, TOP);
  text('TRANSFORMASI AKTIF', 34, 32);

  fill(220, 225, 240);
  textSize(13);
  let modeFlip = flip === -1 ? 'ON' : 'OFF';
  text(`Translasi  : (${tx.toFixed(0)}, ${ty.toFixed(0)})`, 34, 56);
  text(`Rotasi     : ${(degrees(rot)).toFixed(1)}°`, 34, 74);
  text(`Skala      : ${sc.toFixed(2)}x`, 34, 92);
  text(`Refleksi X : ${modeFlip}`, 34, 110);
  text(`Shear      : ${shear.toFixed(2)}`, 34, 128);
}

function keyPressed() {
  let k = key.toLowerCase();

  if (k === 'w') ty -= SPEED;
  if (k === 's') ty += SPEED;
  if (k === 'a') tx -= SPEED;
  if (k === 'd') tx += SPEED;

  if (k === 'r') rot += ROT_SPD;

  if (key === '+' || key === '=') sc += SC_STEP;
  if (key === '-' || key === '_') {
    sc -= SC_STEP;
    if (sc < 0.25) sc = 0.25;
  }

  if (k === 'x') flip *= -1;

  if (k === 'h') {
    shear += SH_STEP;
    if (shear > SH_LIMIT) shear = -SH_LIMIT;
  }

  if (k === '0') {
    tx = 0; ty = 0;
    rot = 0;
    sc = 1;
    flip = 1;
    shear = 0;
  }
}