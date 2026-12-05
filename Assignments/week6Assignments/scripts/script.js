const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

var fps = 1000 / 60;
var timer = setInterval(game, fps);
var funcTimer = setInterval(calculateTimer, 1000);
var seconds = 0;

function calculateTimer(){
    if(states == "game"){
        seconds += 1;
        console.log(seconds)
    }
}

//crashing sound
var crashSound = new Audio('audio/crash.mp3');

//engine sound
var engineSound = new Audio('audio/engine.mp3');
engineSound.loop = true;

var collisionCooldown = 0;

var states = ["title", "game", "gameover"];
var states = "title";

// Switch scenes function
function switchScenes(nameOfScene){
        states = nameOfScene;
}

//create background object
var background = {
    image: document.getElementById('asphalt'),
    y: 0
};

//create second background object for scrolling effect
var background2 = {
    image: document.getElementById('asphalt'),
    y: -canvas.height
};

//create road lines objects and then another one stacked for scrolling effect
var roadLines1 = {
    image: document.getElementById('roadlines'),
    x: 100-2.5,
    y: 0
};

var roadlines1top = {
    image: document.getElementById('roadlines'),
    x: 100-2.5,
    y: -canvas.height
}

var roadlines2 = {
    image: document.getElementById('roadlines'),
    x: 200-2.5,
    y: 0
}

var roadlines2top = {
    image: document.getElementById('roadlines'),
    x: 200-2.5,
    y: -canvas.height
}

var roadlines3 = {
    image: document.getElementById('roadlines'),
    x: 300-2.5,
    y: 0
}

var roadlines3top = {
    image: document.getElementById('roadlines'),
    x: 300-2.5,
    y: -canvas.height
}

var roadlines4 = {
    image: document.getElementById('roadlines'),
    x: 400-2.5,
    y: 0
}

var roadlines4top = {
    image: document.getElementById('roadlines'),
    x: 400-2.5,
    y: -canvas.height
}

//player stuff
var playerSprite = {
    image: document.getElementById('whiteCar'),
    x: canvas.width / 2,
    y: canvas.height / 2 + 250,
    width: 60,
    height: 90,
    color: 'white'
}
var acceleration = 1.2;
var friction = .8;

playerSprite.moveX = 0;

// Powerup stuff <OLD>
// function createPowerUp() {
//     var powerUp = {
//         x: 0,
//         y: 0,
//         radius: 3,
//         color: 'white',
//         drawCircle() {
//             ctx.beginPath();
//             ctx.fillStyle = this.color;
//             ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
//             ctx.fill();
//         }
//     }
//     return powerUp;
// }

var powerUpCooldown = 0;

var storedPowerUp = "None"
var storedPowerUpColor = 'white';

var powerUpDuration = 0;

//creates rectangles as the cars <OLD>
// function createCar() {
//     var car = {
//         x: 0,
//         y: Math.random()*(-(canvas.height)),
//         width: 60,
//         height: 90,
//         color: 'white',
//         drawRect() {
//             ctx.fillStyle = this.color;
//             ctx.fillRect(this.x, this.y, this.width, this.height);
//         }
//     }
//     return car;
// }

//random color of red, green, blue, yellow
var possibleColors = ["red","green","blue","yellow"];
function getRandomColor() {
    randomIndex = Math.floor(Math.random() * possibleColors.length);
    return possibleColors[randomIndex];
};

var carCooldown = 0;
var cars = [];

var powerUps = [];

// Remnant of attempted dashed line system
// var lineCooldown = 0;
// var linesGroup = [];

// Car spawner loop <OLD>
// for (var i = 0; i < carCount; i++) {
//     cars[i] = createCar();
//     cars[i].x = Math.floor(Math.random() * 5)*100 + 20;
//     cars[i].color = getRandomColor();
// };

//function that checks object collisions
function playerCollision(obj, car) {
    if (obj.x < car.x + 60 &&
        obj.x + 60 > car.x &&
        obj.y < car.y + 90 &&
        obj.y + 90 > car.y &&
        obj.color != car.color
    ) {
        return true;
    }
}

//function for player colliding with powerups
function playerToPowerUpCollision(obj, powerUp) {
    var closestX = Math.max(obj.x, Math.min(powerUp.x, obj.x + obj.width));
    var closestY = Math.max(obj.y, Math.min(powerUp.y, obj.y + obj.height));

    var dx = powerUp.x - closestX;
    var dy = powerUp.y - closestY;
    
    var dist = dx * dx + dy * dy;
    return dist <= (powerUp.radius * powerUp.radius);
}







// Actual game
function game() {
    //clear the screen
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    switch(states) {
        case "title":
            //title screen code
            ctx.fillStyle = 'black';
            ctx.font = "50px Arial";
            let titleText = "Traffic Dodger";
            ctx.fillText(titleText, canvas.width / 2 - (ctx.measureText(titleText).width / 2), canvas.height / 2 - 20);
            ctx.font = "20px Arial";
            ctx.fillText("Press ENTER to Start", canvas.width / 2 - (ctx.measureText("Press ENTER to Start").width / 2), canvas.height / 2 + 60);

            if (enter) {
                seconds = 0;
                switchScenes("game");
            }
            break;
            
        case "game":
            // game code

            //clear the screen
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            //start engine sound
            engineSound.play();

            // timer incrementer
            funcTimer++

            if (carCooldown > 0) {
                carCooldown--
            }

            // Remnant of attempted dashed line system
            // if (lineCooldown > 0) {
            //     lineCooldown--
            // }

            if (powerUpCooldown > 0) {
                powerUpCooldown --
            }

            if (powerUpDuration > 0) {
                powerUpDuration--
            }

            // create gray canvas background
            // ctx.fillStyle = 'gray';
            // ctx.fillRect(0, 0, canvas.width, canvas.height);

            // create scrolling background
            ctx.drawImage(background.image, 0, background.y, canvas.width, canvas.height);
            ctx.drawImage(background2.image, 0, background2.y, canvas.width, canvas.height);
            background.y += 8;
            background2.y += 8;
            if (background.y >= canvas.height) {
                background.y = -canvas.height;
            }
            if (background2.y >= canvas.height) {
                background2.y = -canvas.height;
            }

            // Lane lines loop? <attempted, failed>
                // The goal wast initially to make groups of four and then push/splice those groups of four to get dashed road lines, but it didn't come to be.
            // if (lineCooldown === 0) {
            //     linesGroup.push({
            //             x: 100-2.5,
            //             y: -10,
            //             width: 5,
            //             height: 10,
            //             speed: 3,
            //         });
            //     lineCooldown = 60;
            // }

            // for (var n = linesGroup.length - 1; n >= 0; n--) {
            //     lines = linesGroup[n];
            //     lines.y += lines.speed;
                
            //     if (lines.y > canvas.height) {
            //         linesGroup.splice(n, 1); //remove the car from the array
            //         continue;
            //     }
            //     ctx.fillStyle = "white";
            //     ctx.fillRect(linesGroup.x, linesGroup.y, linesGroup.width, linesGroup.height);
            // }

            // Lane lines
            // ctx.fillStyle = 'white';
            // ctx.fillRect(100-2.5, 0, 5, canvas.height);
            // ctx.fillRect(200-2.5, 0, 5, canvas.height);
            // ctx.fillRect(300-2.5, 0, 5, canvas.height);
            // ctx.fillRect(400-2.5, 0, 5, canvas.height);
            ctx.drawImage(roadLines1.image, roadLines1.x, roadLines1.y, 5, canvas.height);
            ctx.drawImage(roadlines1top.image, roadlines1top.x, roadlines1top.y, 5, canvas.height);
            ctx.drawImage(roadlines2.image, roadlines2.x, roadlines2.y, 5, canvas.height);
            ctx.drawImage(roadlines2top.image, roadlines2top.x, roadlines2top.y, 5, canvas.height);
            ctx.drawImage(roadlines3.image, roadlines3.x, roadlines3.y, 5, canvas.height);
            ctx.drawImage(roadlines3top.image, roadlines3top.x, roadlines3top.y, 5, canvas.height);
            ctx.drawImage(roadlines4.image, roadlines4.x, roadlines4.y, 5, canvas.height);
            ctx.drawImage(roadlines4top.image, roadlines4top.x, roadlines4top.y, 5, canvas.height);
            roadLines1.y += 8;
            roadlines1top.y += 8;
            roadlines2.y += 8;
            roadlines2top.y += 8;
            roadlines3.y += 8;
            roadlines3top.y += 8;
            roadlines4.y += 8;
            roadlines4top.y += 8;
            if (roadLines1.y >= canvas.height) {
                roadLines1.y = -canvas.height;
            }
            if (roadlines1top.y >= canvas.height) {
                roadlines1top.y = -canvas.height;
            }
            if (roadlines2.y >= canvas.height) {
                roadlines2.y = -canvas.height;
            }
            if (roadlines2top.y >= canvas.height) {
                roadlines2top.y = -canvas.height;
            }
            if (roadlines3.y >= canvas.height) {
                roadlines3.y = -canvas.height;
            }
            if (roadlines3top.y >= canvas.height) {
                roadlines3top.y = -canvas.height;
            }
            if (roadlines4.y >= canvas.height) {
                roadlines4.y = -canvas.height;
            }
            if (roadlines4top.y >= canvas.height) {
                roadlines4top.y = -canvas.height;
            }

            
            // spawn player
            // ctx.fillStyle = player.color;
            ctx.drawImage(playerSprite.image, playerSprite.x, playerSprite.y, 60, 90);
            
            //old spawn loop code
            // for (var i = 0; i < cars.length; i++){
            //     cars[i].drawRect();
            //     cars[i].y += 4;
            //     if (cars[i].y > canvas.height + 50) {
                //         cars[i].x = Math.floor(Math.random() * 5)*100 + 20;
                //         cars[i].y = -100
                //     }
                // }
            
                
               
            
            if (carCooldown === 0) {
                cars.push({
                    x: Math.floor(Math.random() * 5)*100 + 20,
                    y: -100,
                    width: 60,
                    height: 90,
                    color: getRandomColor(),
                    speed: 4,
                });
                carCooldown = 30;
            }

            for (var i = cars.length - 1; i >= 0; i--) {
                car = cars[i];
                car.y += car.speed;
                
                if (car.y > canvas.height) {
                    cars.splice(i, 1); //remove the car from the array
                    continue;
                }

                if (car.color === 'red') {
                    ctx.drawImage(document.getElementById('redCar'), car.x, car.y, 60, 90);
                } else if (car.color === 'green') {
                    ctx.drawImage(document.getElementById('greenCar'), car.x, car.y, 60, 90);
                } else if (car.color === 'blue') {
                    ctx.drawImage(document.getElementById('blueCar'), car.x, car.y, 60, 90);
                } else {
                    ctx.drawImage(document.getElementById('yellowCar'), car.x, car.y, 60, 90);
                }
                //ctx.fillStyle = car.color;
                //ctx.fillRect(car.x, car.y, car.width, car.height);
            }
            
            //check for player car collision
            for (var j = 0; j < cars.length; j++) {
                if (playerCollision(playerSprite, cars[j])) {
                    engineSound.pause();
                    crashSound.play();
                    switchScenes("gameover")
                }
            }
            
            //checks for player colliding with powerup
            for (var m = 0; m < powerUps.length; m++) {
                if (playerToPowerUpCollision(playerSprite, powerUps[m])) {
                    storedPowerUp = powerUp.color;
                    storedPowerUpColor = powerUp.color;
                    powerUps.splice(m, 1);
                    continue;
                }
                
            }

            //power-ups
            if (powerUpCooldown === 0) {
                powerUps.push({
                    x: Math.floor(Math.random() * 5)*100 + 50,
                    y: -100,
                    radius: 20,
                    color: getRandomColor(),
                    speed: 4,
                });
                powerUpCooldown = 420;
            }
            
            //spawns power-up above screen
            for (var k = powerUps.length - 1; k >= 0; k--) {
                powerUp = powerUps[k];
                powerUp.y += powerUp.speed;
                
                if (powerUp.y > canvas.height) {
                    powerUps.splice(k, 1);
                    continue;
                }
                if (powerUp.color === 'red') {
                    ctx.drawImage(document.getElementById('redOrb'), powerUp.x - 20, powerUp.y - 20, 40, 40);
                } else if (powerUp.color === 'green') {
                    ctx.drawImage(document.getElementById('greenOrb'), powerUp.x - 20, powerUp.y - 20, 40, 40);
                } else if (powerUp.color === 'blue') {
                    ctx.drawImage(document.getElementById('blueOrb'), powerUp.x - 20, powerUp.y - 20, 40, 40);
                } else {
                    ctx.drawImage(document.getElementById('yellowOrb'), powerUp.x - 20, powerUp.y - 20, 40, 40);
                }

                //deletes the power-up if it spawns inside of a car
                if (playerToPowerUpCollision(car, powerUps[k])) {
                    powerUps.splice(k, 1)
                    continue;
                }
                
                // ctx.beginPath();
                // ctx.fillStyle = powerUp.color;
                // ctx.arc(powerUp.x, powerUp.y, powerUp.radius, 0, 2 * Math.PI);
                // ctx.fill();
            }
            
            //checks for spawn collisions and deletes the powerUp if it is inside of a car
           for (let p = cars.length - 1; p >= 0; p--) {
                for (let q = powerUps.length - 1; q >= 0; q--) {
                    if (playerToPowerUpCollision(cars[p], powerUps[q])) {
                    powerUps.splice(q, 1)
                    break;
                    }
                }
           }
            
            if (space && storedPowerUp != 'none') {
                playerSprite.color = storedPowerUp;
                if (storedPowerUp === 'red') {
                    playerSprite.image = document.getElementById('redCar');
                } else if (storedPowerUp === 'green') {
                    playerSprite.image = document.getElementById('greenCar');
                }  else if (storedPowerUp === 'blue') {
                    playerSprite.image = document.getElementById('blueCar');
                } else if (storedPowerUp === 'yellow') {
                    playerSprite.image = document.getElementById('yellowCar');
                }
                storedPowerUp = "none";
                storedPowerUpColor = 'white';
                powerUpDuration = 180;
            }

            if(powerUpDuration === 0){
                playerSprite.color = 'white';
                ctx.drawImage(document.getElementById(`${playerSprite.color}Car`), playerSprite.x, playerSprite.y, 60, 90);
            }

            // Draw stored power up display
            ctx.fillStyle = storedPowerUpColor;
            ctx.font = "30px Arial";
            ctx.fillText(`Power Up: ${storedPowerUp}`, 20, 40);
            ctx.fillStyle = 'black';
            ctx.strokeText(`Power Up: ${storedPowerUp}`, 20, 40);

            // Draw updating timer under power up display
            ctx.fillStyle = "white";
            ctx.fillText(`Time: ${seconds} sec.`, 10, 80);
            ctx.fillStyle = "black";
            ctx.strokeText(`Time: ${seconds} sec.`, 10, 80);

            // Player movement
            playerSprite.moveX *= friction
            playerSprite.x += playerSprite.moveX
            
            // actual movement
            if(a){
                playerSprite.x -= 1;
                playerSprite.moveX -= acceleration
                
            }
            if(d){
                playerSprite.x += 1;
                playerSprite.moveX += acceleration
            }
            
            if (playerSprite.x < 0) {
                playerSprite.x = 0
            }
            if (playerSprite.x > canvas.width - 60) {
                playerSprite.x = canvas.width - 60
            }

            break;
        case "gameover":
            //game over code
            //stop timer and display final time
            ctx.fillStyle = 'black';
            ctx.font = "30px Arial";
            ctx.fillText("Final Time: " + seconds + " sec", canvas.width / 2 - (ctx.measureText("Final Time: " + seconds + " sec").width / 2), canvas.height / 2 - 20);
            
            // Reset car placement
            for (i = 0; i < cars.length; i++) {
                cars[i].y = 20000;
            }

            // Reset powerup placement
            for (j = 0; j < powerUps.length; j++) {
                powerUps[j].y = 20000;
            }
           
            // Display ways to reach new pages
            var restartLine1 = "Press ENTER to try again,"
            var restartLine2 = "or ESCAPE to go to the menu!"
            ctx.fillText(restartLine1, canvas.width/2 - (ctx.measureText(restartLine1).width / 2), canvas.height/2 + 60)
            ctx.fillText(restartLine2, canvas.width/2 - (ctx.measureText(restartLine2).width / 2), canvas.height/2 + 120)
            if (enter) {
                seconds = 0;
                storedPowerUp = "none"
                playerSprite.image = document.getElementById('whiteCar');
                storedPowerUpColor = 'white';
                switchScenes("game");
                
            }
            if (escape) {
                seconds = 0;
                storedPowerUp = "none"
                playerSprite.image = document.getElementById('whiteCar');
                storedPowerUpColor = 'white';
                switchScenes("title");
            }

            break;
    }
}

// PSEUDO CODE Below

/*
Canvas
Context
Framerate

Declare variables, arrays, functions, objects

powerUp.overlaps function (takes player position, powerup position, and powerup color)
	checks if player bounding box overlaps with power-up bounding box
	if true, change player color to power up color
	set power up timer to 4

set playerStartPos variable
playerColor variable

car object
	contains:
		car color variable
		car position/"lane" variable (xPos)
		yPos variable (to move the cars down)

carCollision function (takes player position and color and enemy car position and color)
	checks if player bounding box overlaps with enemy car bounding box
	if true but same color, nothing happens
	if true and different color, player dies
	else nothing happens

Key pressed variables
key "a"
key "d"
key "enter"
key "escape"

Game loop
	Game states
		case “title”
			text (game name, description, directions, etc)
			start button
			if (start){
    				set initial variables to 0
    				switchScenes(“game”)
			}

		case “game”
			start timer
				Increment timer variable by one every 60 frames
			set cooldown decrement
			loop to create obstacles
				Move the obstacle down the screen
				check for hitbox overlap
				if (carsCollision(player, cars[i]) && cooldown <= 0){
    					switchScenes(“game over”)
				}
			loop to create power-ups
				move powerup down the screen
					at a slightly faster rate than the obstacle cars?
				if (powerUp.overlaps(player)){
    					move powerup off of screen
    					cooldown = 180
    					player.color = powerup.color
				}
			if statements for keypresses
				Check for:
					- a (move left)
					- d (move right)
					- enter (confirm)
					- escape (deny)
			prevent player from moving off of the screen
			make canvas background black
				set fillStyle and then fillRect
			draw "lanes" with a function
				set four positions to draw small rectangles in
				draw a rectangle every [x interval]
				move every rectangle down every frame
				when rectangle reaches the bottom, delete it?
			draw player
			create HUD
		Case “game over”
			Game over text
			Show final time
			"yes" variable set to false
			"no" variable set to false
			Do you want to play again?
			Press enter to play again, press escape to go back to title
				check for player inputs
				If ([confirm key] = true){
    					switchScenes(“game”)
				}
				If ([deny key] = true){
    					switchScenes(“title”)
				}
*/

//test functionality of random car speeds
// Add pseudo code to this file before turning in - IMPORTANT
//try to get lane lines to be dotted and moving do