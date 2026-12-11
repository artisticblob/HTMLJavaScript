// Simple setup
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

var fps = 1000 / 60;
var timer = setInterval(game, fps);

// Variables
    // State setter
var states = ["title", "game", "gameover"];
var states = "game";

    // Star stuff
var starCount = 50;
var stars = [];

    // Defining play area/HUD area
var hudHeight = 100;
var playArea = {tlx:0, tly:0, brx:canvas.width, bry:(canvas.height - hudHeight), width:canvas.width, height:(canvas.height - hudHeight)};
var hudArea = {tlx:0, tly:(canvas.height - hudHeight), brx:canvas.width, bry:canvas.height, width:canvas.width, height:hudHeight};

    // Player
var startPoint = {x:100,y:(canvas.height/2)};
var player = {image:document.getElementById("playerShipPlaceholder"), x:1, y:1, moveX:0, moveY:0, height:50, width:30};
var acceleration = 0.5;
var friction = 0.95;

var ammo = 0;
var health = 3;
var score = 0;

var shootCooldown = 0;
var blockerTimer = 0;

// Functions
    // Scene-switcher
function switchScenes(nameOfScene){
    states = nameOfScene;
}

    // Star creation
function createBGStar(){
    var star = {
        x: 0,
        y: 0,
        radius: 0,
        color: "black",
        drawCircle: function () {
            ctx.beginPath();
            ctx.fillStyle = this.color
            ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
            ctx.fill();
        },
    }
    return star;
}

for (var i = 0; i < starCount; i++) {
    stars[i] = createBGStar();
    stars[i].x = Math.random() * canvas.width;
    stars[i].y = Math.random() * playArea.height;
    stars[i].radius = Math.random() * 10;
    stars[i].color = "black";
}

    // Shooting bullets
function playerShoot(){
    ctx.fillStyle = "lime";
    ctx.fillRect((player.width + 5), (player.height + (player.height/2) - 5), canvas.width, 10)
}

    // Bullet blocking
function blockBullets(){
    // draw area visual
    // detect area
    // if bullets are in area and x is true,
        // delete bullet
        // add one to ammo counter
}

    // Drawing hp
function drawHealthPoint(xOffset){
    var hitPointBar = {
        x: 0,
        y: 0,
        width: 20,
        height: 40
    }
    ctx.fillStyle = "red";
    ctx.fillRect((hudArea.tlx + xOffset), (hudArea.bry - 40), 20, 40)
}

// Pre-game setup
player.x = startPoint.x
player.y = startPoint.y

// Game itself
function game () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    switch(states) {
        // Title screen code
        case "title":
            ctx.fillStyle = 'black';
            ctx.font = "50px Arial";
            let titleText = "RETURN TO SHOOTER";
            ctx.fillText(titleText, canvas.width / 2 - (ctx.measureText(titleText).width / 2), canvas.height / 2 - 20);
            ctx.font = "20px Arial";
            ctx.fillText("Press Z to Start", canvas.width / 2 - (ctx.measureText("Press Z to Start").width / 2), canvas.height / 2 + 60);
            ctx.fillText("(This is a placeholder title screen, things will change.)", canvas.width / 2 - (ctx.measureText("(This is a placeholder title screen, things will change.)").width / 2), canvas.height / 2 + 90);
            ctx.fillText("(If nothing changes, uhhh... my bad..?)", canvas.width / 2 - (ctx.measureText("(If nothing changes, uhhh... my bad..?)").width / 2), canvas.height / 2 + 120);

            if (z) {
                switchScenes("game");
            }

            break;
        // Game screen code
        case "game":
        // Functional code
            // Moving player
            if(up){
                player.moveY -= acceleration
            }
            if(down){
                player.moveY += acceleration
            }
            if(left){
                player.moveX -= acceleration
            }
            if(right){
                player.moveX += acceleration
            }

            player.moveX *= friction
            player.moveY *= friction

            player.x += player.moveX
            player.y += player.moveY

            // Shoot cooldown decrementer
            if(shootCooldown > 0){
                shootCooldown--
                console.log(`Current Cooldown: ${shootCooldown}`)
            }

            // temporary "reload" code
            if(x && ammo < 5){
                ammo = 5
                console.log(ammo)
            }

            // Firing bullet code
            if(z && ammo > 0 && shootCooldown === 0){
                console.log(`Bullet shot!`)
                ammo--
                shootCooldown = 10
                console.log(`Ammo count has been reduced to ${ammo}!`)
            }
            else if(z && ammo === 0 && shootCooldown === 0){
                console.log("No bullets to shoot.")
            }

        // Drawing background
            // Drawing stars and moving them left; when off left of screen, star vanishes and is set to a random pos just off the right of the screen
            for (var i = 0; i < stars.length; i++) {
                stars[i].drawCircle();
                stars[i].x--;
                if (stars[i].x < 0  - stars[i].radius * 2) {
                    stars[i].x = canvas.width + 10 + (Math.random() * (stars[i].radius * 2))
                    stars[i].y = (Math.random() * playArea.height)
                }
            }
        // Drawing bullets
        
        // Drawing player/enemies
            // Spawning player
            ctx.drawImage(player.image, player.x, player.y, player.height, player.width)
            
            
            // HUD divider
            // Drawing HUD
                // HUD background
                ctx.fillStyle = "black"
                ctx.fillRect(hudArea.tlx, hudArea.tly, hudArea.width, hudArea.height)

                // HUD text & graphics
                ctx.fillStyle = "white";
                ctx.font = "40px pikselator";
                ctx.fillText(`HP:`, (hudArea.tlx + 10), (hudArea.tly + 35));
                drawHealthPoint(10)
                drawHealthPoint(30)
                drawHealthPoint(50)

            break;
        // Game-over screen code
        case "gameover":

            break;
    }
}