// Simple setup
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

var fps = 1000 / 60;
var timer = setInterval(game, fps);

// Variables
    // State setter
var states = ["title", "game", "gameover"];
var states = "game";

    // Screen space allotment
var hudHeight = 100;
var playArea = {tlx:0, tly:0, brx:canvas.width, bry:canvas.height - hudHeight};
var hudArea = {tlx:0, tly:canvas.height - hudHeight, brx:canvas.width, bry:canvas.height};

    // Star stuff
var starCount = 50;
var stars = [];

    // Player
var startPoint = {x:100,y:(canvas.height/2)};
var player = {
    image:document.getElementById("playerSprite"),
    x:1,
    y:1,
    moveX:0,
    moveY:0,
    width: 64,
    height: 36
};

var acceleration = 0.4;
var friction = 0.95;

var playerBullets = [];
var playerShootCooldown = 0;
var ammo = 0;
var health = 3;
var score = 0;

var blockerTimer = 0;

var enemyKillCount = 0;
var waveKillCount = 0

    // Enemies
var enemy = {
    image:document.getElementById("enemySprite"),
    x:1,
    y:1,
    width: 64,
    height: 36
};

var enemyShootCooldown = 0;

var waveSlot1 = {x:canvas.width - rand(80, 150), y:0 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20))}
var waveSlot2 = {x:canvas.width - rand(80, 150), y:100 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20))}
var waveSlot3 = {x:canvas.width - rand(80, 150), y:200 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20))}
var waveSlot4 = {x:canvas.width - rand(80, 150), y:300 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20))}
var waveSlot5 = {x:canvas.width - rand(80, 150), y:400 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20))}
var waveSlot6 = {x:canvas.width - rand(80, 150), y:500 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20))}


var waveCooldown = 0;
var wave = 1;
var waveEnemyCount = 3;
// Increment waveEnemyCount by 2 per wave reached
var enemyMaxPerWave = 7;

    // HP thing
var healthPip = {
    x: 0,
    y: 0,
    width: 32,
    height: 42,
    image: document.getElementById("hpPip")
}

// Functions
    // Scene-switcher
function switchScenes(nameOfScene){
    states = nameOfScene;
}

    // Randomizer
function rand(low, high){
    return Math.random()*(high - low) + low;
}

    // Star creation
function createBGStar(){
    var star = {
        x: 0,
        y: 0,
        size: 32,
        scale: 1,
        image:document.getElementById("starBigger"),
        drawStar: function () {
            ctx.drawImage(star.image, star.x, star.y, star.size, star.size)
        },
    }
    star.scale = rand(0.3, 1.8)
    star.size = star.size * star.scale
    return star;
};

for (var i = 0; i < starCount; i++) {
    stars[i] = createBGStar();
    stars[i].x = Math.random() * canvas.width;
    stars[i].y = Math.random() * canvas.height;
};

    // Bullet Blocking
function spawnBlocker(){
    
};

function blockBullets(){
    // detect area
    // if bullets are in area and x is true,
        // delete bullet
        // add one to ammo counter
};
// Play with this later
    // Collision function
function collision(obj1, obj2){
    if(
        obj1.x < obj2.x + obj2.width && 
        obj1.x + obj1.width > obj2.x && 
        obj1.y < obj2.y + obj2.height && 
        obj1.y + obj1.height > obj2.y
    ){
        console.log("A collision has occurred!")
        return true
    }
}

// Pre-game setup
player.x = startPoint.x;
player.y = startPoint.y;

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

            // Blocker function
            if(x){
                var bulletBlocker = {
                    
                }
            }

            // Dev reload function; sets player to 3 ammo
            if(v){
                ammo = 3
                console.log("Set ammo to: 3!")
            }

            // Shooting code
            if(playerShootCooldown > 0){
                playerShootCooldown--
            }

            if(z && playerShootCooldown === 0 && ammo > 0){
                playerBullets.push({
                    x:player.x + player.width,
                    y:player.y + ((player.height/5)*3),
                    width: ((64/4)*3),
                    height: ((14/4)*3),
                    speed: 32,
                    image:document.getElementById("playerBullet")
                });
                playerShootCooldown = 10;
                ammo--
                console.log(`Shot fired! Your remaining ammo count is: ${ammo}!`)
            }
            else if(z && ammo === 0){
                console.log("Hey dummy, you're outta ammo!")
            }

            // Death code
            if(health === 0){
                // play some kinda explosion animation & sound
                switchScenes("gameover")
            }


        // Drawing background
        
        // Black background
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        
        // Drawing stars and moving them left; when off left of screen, star vanishes and is set to a random pos just off the right of the screen
        for (var i = 0; i < stars.length; i++) {
                stars[i].drawStar();
                stars[i].x--;
                if (stars[i].x < -(stars[i].size)) {
                    // console.log(stars[i].size)
                    stars[i].x = canvas.width + 10 + (Math.random() * stars[i].size)
                    stars[i].y = (Math.random() * playArea.bry)
                    stars[i].size = 32
                    stars[i].scale = rand(0.3, 1.8)
                    stars[i].size = stars[i].size * stars[i].scale
                }
            }
            // Drawing bullets & checking collision
            for(var d = playerBullets.length -1; d >= 0; d--){
                var bullet = playerBullets[d];
                
                bullet.x += bullet.speed;
                
                if(bullet.x > canvas.width + bullet.width){
                    playerBullets.splice(d, 1);
                    console.log("Bullet left screen and was deleted.")
                    continue;
                }
                
                ctx.drawImage(bullet.image, bullet.x, bullet.y, bullet.width, bullet.height)
            }

        // Drawing player/enemies
            // Spawning player
            ctx.drawImage(player.image, player.x, player.y, player.width, player.height)
            
            // Enemy placement placeholder
            ctx.drawImage(enemy.image, waveSlot1.x, waveSlot1.y, enemy.width, enemy.height)
            ctx.drawImage(enemy.image, waveSlot2.x, waveSlot2.y, enemy.width, enemy.height)
            ctx.drawImage(enemy.image, waveSlot3.x, waveSlot3.y, enemy.width, enemy.height)
            ctx.drawImage(enemy.image, waveSlot4.x, waveSlot4.y, enemy.width, enemy.height)
            ctx.drawImage(enemy.image, waveSlot5.x, waveSlot5.y, enemy.width, enemy.height)
            ctx.drawImage(enemy.image, waveSlot6.x, waveSlot6.y, enemy.width, enemy.height)
            
        // Drawing HUD
            ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
            ctx.fillRect(hudArea.tlx, hudArea.tly, canvas.width, hudArea.bry);
            ctx.strokeStyle = "white";
            ctx.lineWidth = 3;
            ctx.strokeRect(hudArea.tlx, hudArea.tly, canvas.width, hudArea.bry)
            ctx.fillStyle = "white";
            ctx.font = "30px arcadeFont";
            ctx.fillText("HP:", hudArea.tlx + 15, hudArea.tly + 38)
            if(health >= 1){
                ctx.drawImage(healthPip.image, hudArea.tlx, hudArea.tly + 50)
            }
            if(health >= 2){
                ctx.drawImage(healthPip.image, hudArea.tlx + healthPip.width, hudArea.tly + 50)
            }
            if(health >= 3){
                ctx.drawImage(healthPip.image, hudArea.tlx + (healthPip.width * 2), hudArea.tly + 50)
            }

            // Text spacing variable
            var hTS = 100
            ctx.fillText("AMMO:", hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS, hudArea.tly + 38)
            ctx.fillText("WAVE:", hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS + ctx.measureText("AMMO:").width + hTS, hudArea.tly + 38)
            ctx.fillText("SCORE:", hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS + ctx.measureText("AMMO:").width + hTS + ctx.measureText("WAVE:").width + 220, hudArea.tly + 38)
            
            break;
        // Game-over screen code
        case "gameover":

            break;
    }
}