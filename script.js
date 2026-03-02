const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const btnLanzar = document.getElementById("btnLanzar");

/* VARIABLES */

let gravedad = 0.4;
let lanzado = false;
let cargando = false;
let potencia = 0;
let potenciaMax = 35;
let puntaje = 0;

let balon = {
x:80,
y:350,
radio:12,
velX:0,
velY:0
};

let aro = {
x:350,
y:150,
ancho:70,
alto:8
};

let tablero = {
x:420,
y:120,
ancho:8,
alto:90
};

/* DEFENSAS */

let defensas = [];

function agregarDefensa(){

if(defensas.length >= 2) return;

let num = defensas.length + 1;

let altura = 60 + (num-1)*20;

defensas.push({
x: canvas.width * 0.45,
y: canvas.height * 0.35 - altura/2,
ancho:15,
alto:altura,
velX:2 + num,
direccion:1
});

}

/* CANVAS RESPONSIVE */

function ajustarCanvas(){

let ancho = window.innerWidth;

if(ancho < 600){

canvas.width = ancho - 20;
canvas.height = (ancho - 20) * 0.8;

}else{

canvas.width = 520;
canvas.height = 450;

}

/* POSICIONES */

balon.x = canvas.width * 0.15;
balon.y = canvas.height - 40;

aro.x = canvas.width * 0.70;
aro.y = canvas.height * 0.30;

tablero.x = aro.x + 70;
tablero.y = aro.y - 30;

balon.radio = canvas.width < 600 ? 10 : 12;

}

window.addEventListener("resize", ajustarCanvas);

/* REINICIAR */

function reiniciar(){

balon.x = canvas.width * 0.15;
balon.y = canvas.height - 40;

balon.velX = 0;
balon.velY = 0;

lanzado = false;

potencia = 0;

}

/* CONTROLES TECLADO */

document.addEventListener("keydown", e=>{

if(e.code==="Space" && !lanzado){

cargando=true;

}

});

document.addEventListener("keyup", e=>{

if(e.code==="Space" && !lanzado){

cargando=false;

balon.velY = -potencia;
balon.velX = potencia * 0.6;

lanzado=true;

}

});

/* CONTROLES MOBILE */

btnLanzar.addEventListener("touchstart", ()=>{

if(!lanzado){
cargando=true;
}

});

btnLanzar.addEventListener("touchend", ()=>{

if(!lanzado){

cargando=false;

balon.velY = -potencia;
balon.velX = potencia * 0.6;

lanzado=true;

}

});

/* LOGICA */

function actualizar(){

if(cargando){

potencia += 0.5;

if(potencia > potenciaMax) potencia = potenciaMax;

}

if(lanzado){

balon.velY += gravedad;

balon.x += balon.velX;
balon.y += balon.velY;

}

/* TABLERO */

if(
balon.x + balon.radio > tablero.x &&
balon.x - balon.radio < tablero.x + tablero.ancho &&
balon.y > tablero.y &&
balon.y < tablero.y + tablero.alto
){

balon.velX *= -0.7;

balon.x = tablero.x - balon.radio;

}

/* DEFENSAS */

defensas.forEach(def=>{

def.x += def.velX * def.direccion;

if(def.x < canvas.width * 0.35 || def.x + def.ancho > canvas.width * 0.85){

def.direccion *= -1;

}

if(
balon.x + balon.radio > def.x &&
balon.x - balon.radio < def.x + def.ancho &&
balon.y + balon.radio > def.y &&
balon.y - balon.radio < def.y + def.alto
){

balon.velX *= -0.7;
balon.x = def.x - balon.radio;

}

});

/* ENCESTE */

if(
balon.x > aro.x &&
balon.x < aro.x + aro.ancho &&
balon.y > aro.y &&
balon.y < aro.y + aro.alto &&
balon.velY > 0
){

puntaje += 2;

reiniciar();

if(puntaje === 6 || puntaje === 12){

agregarDefensa();

}

}

if(balon.y > canvas.height){

reiniciar();

}

}

/* DIBUJO */

function dibujar(){

ctx.clearRect(0,0,canvas.width,canvas.height);

/* CANCHA */

ctx.fillStyle="#d48a3a";
ctx.fillRect(0,0,canvas.width,canvas.height);

/* LINEA CENTRAL */

ctx.strokeStyle="white";
ctx.lineWidth=3;

ctx.beginPath();
ctx.moveTo(canvas.width/2,0);
ctx.lineTo(canvas.width/2,canvas.height);
ctx.stroke();

/* CIRCULO CENTRAL */

ctx.beginPath();
ctx.arc(canvas.width/2,canvas.height/2,40,0,Math.PI*2);
ctx.stroke();

/* TABLERO */

ctx.fillStyle="white";
ctx.fillRect(tablero.x,tablero.y,tablero.ancho,tablero.alto);

ctx.strokeStyle="black";
ctx.strokeRect(tablero.x-15,tablero.y+20,30,25);

/* ARO */

ctx.fillStyle="red";
ctx.fillRect(aro.x,aro.y,aro.ancho,aro.alto);

/* BALON */

ctx.beginPath();
ctx.arc(balon.x,balon.y,balon.radio,0,Math.PI*2);
ctx.fillStyle="#ff7a00";
ctx.fill();

ctx.strokeStyle="black";
ctx.stroke();

/* DEFENSAS */

ctx.fillStyle="blue";

defensas.forEach(def=>{

ctx.fillRect(def.x,def.y,def.ancho,def.alto);

});

/* BARRA POTENCIA */

if(!lanzado){

ctx.strokeStyle="black";
ctx.strokeRect(20,canvas.height-25,150,15);

ctx.fillStyle="green";
ctx.fillRect(20,canvas.height-25,potencia*4,15);

}

/* PUNTAJE */

ctx.fillStyle="black";
ctx.font="20px Arial";
ctx.fillText("Puntaje: "+puntaje,10,25);

}

/* LOOP */

function loop(){

actualizar();
dibujar();

requestAnimationFrame(loop);

}

ajustarCanvas();
reiniciar();
loop();