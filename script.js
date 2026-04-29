
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xbfd1e5);

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth / window.innerHeight,
0.1,
1000
);


const renderer = new THREE.WebGLRenderer({
antialias: true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

renderer.shadowMap.enabled = true;

document.body.appendChild(
renderer.domElement
);


const light = new THREE.DirectionalLight(
0xffffff,
1
);

light.position.set(
5,
10,
5
);

light.castShadow = true;

scene.add(light);

const ambientLight =
new THREE.AmbientLight(
0x404040
);

scene.add(ambientLight);




const trackGeometry =
new THREE.PlaneGeometry(
10,
500
);

const trackMaterial =
new THREE.MeshStandardMaterial({
color: 0xffffff
});

const track =
new THREE.Mesh(
trackGeometry,
trackMaterial
);

track.rotation.x =
-Math.PI / 2;

track.receiveShadow = true;

scene.add(track);




const playerGeometry =
new THREE.BoxGeometry(
1,
1,
1
);

const playerMaterial =
new THREE.MeshStandardMaterial({
color: 0xff0000
});

const player =
new THREE.Mesh(
playerGeometry,
playerMaterial
);

player.position.y = 0.5;

player.castShadow = true;

scene.add(player);


const obstacles = [];

for(let i = 0; i < 20; i++){

const obstacle =
new THREE.Mesh(

new THREE.BoxGeometry(1,1,1),

new THREE.MeshStandardMaterial({
color: 0x000000
})

);

obstacle.position.set(

(Math.random()*6)-3,
0.5,
-10 * (i + 5)

);

obstacle.castShadow = true;

obstacle.passed = false;

obstacles.push(obstacle);

scene.add(obstacle);

}



camera.position.set(
0,
5,
10
);

camera.lookAt(
player.position
);



document.addEventListener(
"keydown",
(event)=>{

if(event.key === "ArrowLeft"){

player.position.x -= 1;

}

if(event.key === "ArrowRight"){

player.position.x += 1;

}

}
);




let score = 0;

const scoreText =
document.getElementById("score");




function checkCollision(){

obstacles.forEach(
(obstacle)=>{

const dx =
Math.abs(
player.position.x
-
obstacle.position.x
);

const dz =
Math.abs(
player.position.z
-
obstacle.position.z
);



if(dx < 1 && dz < 1){

document
.getElementById("gameOver")
.style.display = "block";

cancelAnimationFrame(
animationId
);

}


if(
!obstacle.passed
&&
obstacle.position.z
>
player.position.z
){

obstacle.passed = true;

score++;

scoreText.innerText = score;

}

}

);

}


let speed = 0.3;

let animationId;


function animate(){

animationId =
requestAnimationFrame(
animate
);


player.position.z -= speed;


obstacles.forEach(
(obstacle)=>{

obstacle.position.z += speed;


if(obstacle.position.z > 10){

obstacle.position.z = -200;

obstacle.position.x =
(Math.random()*6)-3;

obstacle.passed = false;

}

}
);


camera.position.z =
player.position.z + 10;

camera.position.x =
player.position.x;

camera.lookAt(
player.position
);


checkCollision();



renderer.render(
scene,
camera
);

}

animate();


function restartGame(){

location.reload();

}


window.addEventListener(
"resize",
()=>{

camera.aspect =
window.innerWidth /
window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(
window.innerWidth,
window.innerHeight
);

}
);