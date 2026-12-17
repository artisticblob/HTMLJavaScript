
/*
Questions for tomorrow:
    - how to do collision function
    
To-Do:
    - enemy spawning/wave systems
        - enemies spawn six at a time into associated "zones"
            - if statement to check if there are more than six enemies in the "enemiesLeftInWave" variable
                - if more than six are detected, spawn in all slots, don't bother randomizing
                - if less than six are detected, spawn in randomized slots
        - waves have a linearly increasing amount of enemies in them (+2 per wave beaten)
        - when player beats all enemies in the current wave, small cooldown before next wave appears
    - collision
        - implement into player bullet code (bullet/enemy interaction)
        - implement into enemy bullet code (enemy bullet/blocker & enemy bullet/player interactions)
    - proper sprites (references like galaga and whatnot, just make this look right)
        - idea: red game over screen with a black version of the ship sprite broken in pieces and a bullet on the other side of it?

Potential Changes?
    - Make the movement speed tighter?
        - Like, essentially remove the slipperyness of the movement to have more arcade-y controls (acceleration is nonexistent)

*/
// Simple setup
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

var fps = 1000 / 60;
var timer = setInterval(game, fps);

// Variables
    // State setter
var states = ["title", "game", "gameover"];
var states = "gameover";

    // Screen space allotment
var hudHeight = 100;
var playArea = {tlx:0, tly:0, brx:canvas.width, bry:canvas.height - hudHeight};
var hudArea = {tlx:0, tly:canvas.height - hudHeight, brx:canvas.width, bry:canvas.height};

    // Star stuff
var starCount = 50;
var stars = [];
var starCountExtra = 50;
var starsExtra = [];

    // Defining play area/HUD area
var hudHeight = 100;
var playArea = {tlx:0, tly:0, brx:canvas.width, bry:(canvas.height - hudHeight), width:canvas.width, height:(canvas.height - hudHeight)};
var hudArea = {tlx:0, tly:(canvas.height - hudHeight), brx:canvas.width, bry:canvas.height, width:canvas.width, height:hudHeight};

    // Player
var startPoint = {x:100,y:(canvas.height/2)};
var player = {
    image:document.getElementById("playerSprite"),
    x:0,
    y:0,
    moveX:0,
    moveY:0,
    width: 66,
    height: 36,
    invulnerable: false
};

var dashCooldown = 0;
var acceleration = 0.4;
var friction = 0.95;

var playerBullets = [];
var playerShootCooldown = 0;
var ammo = 0;
var health = 3;
var score = 0;

var blocker = {
    image:document.getElementById("blocker"),
    width: 32,
    height: 64
}

var blockerOnCooldown = false;
var blockerCooldownTimer = 0;
var blockerTimer = 0;

// Enemies
var enemy = {
    image:document.getElementById("enemySprite"),
    x:1,
    y:1,
    width: 64,
    height: 36
};

var enemyShootCooldown = 0;

var waveSlot1 = {x:canvas.width - rand(80, 150), y:0 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20)), taken:false}
var waveSlot2 = {x:canvas.width - rand(80, 150), y:100 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20)), taken:false}
var waveSlot3 = {x:canvas.width - rand(80, 150), y:200 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20)), taken:false}
var waveSlot4 = {x:canvas.width - rand(80, 150), y:300 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20)), taken:false}
var waveSlot5 = {x:canvas.width - rand(80, 150), y:400 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20)), taken:false}
var waveSlot6 = {x:canvas.width - rand(80, 150), y:500 + rand(((enemy.height / 2) - 20), ((enemy.height / 2) + 20)), taken:false}


var waveCooldown = 0;
var wave = 1;
var enemiesLeftInWave = 0;
var maxEnemies = 3;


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

    // Randomizers
function rand(low, high){
    return Math.random()*(high - low) + low;
}

var possibleSlots = ["slot1", "slot2", "slot3", "slot4", "slot5", "slot6"]
function waveSlotRandomizer(){

}

    // Wave initializer
function startWave(waveNumber, enemyCount){
    
}

// Unrelated to the above:
// if waveCooldown === 0 && enemiesLeftInWave === 0, then startWave(wave, enemiesLeftInWave)
// if enemiesLeftInWave === 0, then wave++, maxEnemies+=2, enemiesLeftInWave=maxEnemies, waveCooldown = 600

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
function createBGStarExtra(){
    var starExtra = {
        x: 0,
        y: 0,
        size: 32,
        scale: 1,
        image:document.getElementById("starBigger"),
        drawStarstarExtra: function () {
            ctx.drawImage(starExtra.image, starExtra.x, starExtra.y, starExtra.size, starExtra.size)
        },
    }
    starExtra.scale = rand(0.3, 1.8)
    starExtra.size = starExtra.size * starExtra.scale
    return starExtra;
};

for (var i = 0; i < starCount; i++) {
    stars[i] = createBGStar();
    stars[i].x = Math.random() * canvas.width;
    stars[i].y = Math.random() * canvas.height;
};
for (var p = 0; p < starCount; p++) {
    starsExtra[p] = createBGStarExtra();
    starsExtra[p].x = Math.random() * canvas.width;
    starsExtra[p].y = Math.random() * canvas.height;
};

    // Bullet Blocking
    function blockBullets(){
    // detect area
    // if bullets are in area and x is true,
        // delete bullet
        // add one to ammo counter
};
// Play with this later
    // Collision function
function collision(thing1, thing2){
    console.log(`The "collision" function has been called!`)
    console.log(`object 1's x position is: ${thing1.x}!`)
    if(
        thing1.x < thing2.x + thing2.width && 
        thing1.x + thing1.width > thing2.x && 
        thing1.y < thing2.y + thing2.height && 
        thing1.y + thing1.height > thing2.y
    ){
        console.log("A collision has occurred!")
        return true
    }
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
player.x = startPoint.x;
player.y = startPoint.y;

// Game itself
function game () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    switch(states) {
        // Title screen code
        case "title":
            for (var i = 0; i < stars.length; i++) {
                stars[i].drawStar();
                stars[i].x -= 0.5;
                if (stars[i].x < -(stars[i].size)) {
                    stars[i].x = canvas.width + 10 + (Math.random() * stars[i].size)
                    stars[i].y = (Math.random() * playArea.bry)
                    stars[i].size = 32
                    stars[i].scale = rand(0.3, 1.8)
                    stars[i].size = stars[i].size * stars[i].scale
                }
            }
            ctx.fillStyle = "rgba(0,0,0,0.5)";
            ctx.fillRect(0, 0, canvas.width, canvas.height)
            for (var p = 0; p < stars.length; p++) {
                starsExtra[p].drawStarstarExtra();
                starsExtra[p].x--;
                if (starsExtra[p].x < -(starsExtra[p].size)) {
                    starsExtra[p].x = canvas.width + 10 + (Math.random() * starsExtra[p].size)
                    starsExtra[p].y = (Math.random() * playArea.bry)
                    starsExtra[p].size = 32
                    starsExtra[p].scale = rand(0.3, 1.8)
                    starsExtra[p].size = starsExtra[p].size * starsExtra[p].scale
                }
            }

            // Title Text
            ctx.fillStyle = 'white';
            ctx.font = "50px arcadeFont";
            let titleText = "RETURN TO SHOOTER";
            ctx.fillText(titleText, canvas.width / 2 - (ctx.measureText(titleText).width / 2), canvas.height / 2 - 20);
            ctx.font = "20px arcadeFont";
            ctx.fillText("Press Z to Start", canvas.width / 2 - (ctx.measureText("Press Z to Start").width / 2), canvas.height / 2 + 60);
            ctx.fillText("(This is a placeholder title screen, things will change.)", canvas.width / 2 - (ctx.measureText("(This is a placeholder title screen, things will change.)").width / 2), canvas.height / 2 + 90);
            ctx.fillText("(If nothing changes, uhhh... my bad..?)", canvas.width / 2 - (ctx.measureText("(If nothing changes, uhhh... my bad..?)").width / 2), canvas.height / 2 + 120);

            if (z) {
                switchScenes("game");
            }

            /*
            Make the titlescreen scroll stars (2 levels of depth w/ a semitransparent black square in between?) 
            */

            break;
        // Game screen code
        case "game":
        
        // Drawing stars and moving them left; when off left of screen, star vanishes and is set to a random pos just off the right of the screen
            for (var i = 0; i < stars.length; i++) {
                stars[i].drawStar();
                stars[i].x -= 0.5;
                if (stars[i].x < -(stars[i].size)) {
                    stars[i].x = canvas.width + 10 + (Math.random() * stars[i].size)
                    stars[i].y = (Math.random() * playArea.bry)
                    stars[i].size = 32
                    stars[i].scale = rand(0.3, 1.8)
                    stars[i].size = stars[i].size * stars[i].scale
                }
            }
            ctx.fillStyle = "rgba(0,0,0,0.5)";
            ctx.fillRect(0, 0, canvas.width, canvas.height)
            for (var p = 0; p < stars.length; p++) {
                starsExtra[p].drawStarstarExtra();
                starsExtra[p].x--;
                if (starsExtra[p].x < -(starsExtra[p].size)) {
                    starsExtra[p].x = canvas.width + 10 + (Math.random() * starsExtra[p].size)
                    starsExtra[p].y = (Math.random() * playArea.bry)
                    starsExtra[p].size = 32
                    starsExtra[p].scale = rand(0.3, 1.8)
                    starsExtra[p].size = starsExtra[p].size * starsExtra[p].scale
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

                if(collision(bullet, enemy)){
                    enemy.x = 64000;
                    playerBullets.splice(d, 1);
                    console.log("Enemy has been shot and removed!")
                    score++
                }
            }

            // Blocker function
            if(blockerTimer != 180){
                if(x && blockerCooldownTimer === 0 && blockerTimer < 180){
                    ctx.drawImage(blocker.image, (player.x + player.width + 5), (player.y + (player.height/2) - (blocker.height/2)))
                    blockerTimer++                
                }
                if(x == false && blockerTimer < 180 && blockerTimer > 0){
                    blockerTimer--
                }
            }
            else if(blockerTimer === 180 && blockerOnCooldown == false){
                blockerCooldownTimer = 300
                blockerOnCooldown = true
                // "powering down" noise
            }
            else if(blockerCooldownTimer > 0 && blockerOnCooldown == true){
                blockerCooldownTimer--
            }
            else if(blockerCooldownTimer === 0 && blockerOnCooldown == true){
                blockerOnCooldown = false
                blockerTimer = 0
                // "powering up" noise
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
            ctx.fillStyle = "black";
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
            ctx.fillText(`${ammo}`, hudArea.tlx + 15 + ctx.measureText(`HP:`).width + hTS, hudArea.tly + 38 + 45)
            ctx.fillText("WAVE:", hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS + ctx.measureText("AMMO:").width + hTS, hudArea.tly + 38)
            ctx.fillText(`${wave}`, hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS + ctx.measureText("AMMO:").width + hTS, hudArea.tly + 38 + 45)
            ctx.fillText("SCORE:", hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS + ctx.measureText("AMMO:").width + hTS + ctx.measureText("WAVE:").width + 220, hudArea.tly + 38)
            ctx.fillText(`${score}`, hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS + ctx.measureText("AMMO:").width + hTS + ctx.measureText("WAVE:").width + 220, hudArea.tly + 38 + 45)
        
        // Functional code
            // Screen boundaries
            if(player.x < 0){
                player.x = 0
            }
            if(player.y < 0){
                player.y = 0
            }
            if(player.x + player.width > canvas.width){
                player.x = canvas.width - player.width
            }
            if(player.y + player.height > playArea.bry){
                player.y = playArea.bry - player.height
            }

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

            // Dev reload function
            if(v){
                ammo += 10
                console.log(`Set ammo to: ${ammo}!`)
            }

            // Dash code (hopefully)
            var dashSpeed = 5
            if(dashCooldown > 0){
                dashCooldown--
            }

            if(c && (up || down) && ammo > 2 && dashCooldown === 0){
                ammo-=2;
                dashCooldown = 60;
                if(up){
                    console.log(`Dashed UP with ${ammo} ammo remaining!`)
                    player.moveY = Math.abs(player.moveY) * -1
                    player.moveY = player.moveY -= dashSpeed
                }
                else if (down){
                    console.log(`Dashed DOWN with ${ammo} ammo remaining!`)
                    player.moveY = Math.abs(player.moveY)
                    player.moveY = player.moveY += dashSpeed
                }

            }

            // Shooting code
            if(playerShootCooldown > 0){
                playerShootCooldown--
            }

            if(z && playerShootCooldown === 0 && ammo > 0){
                playerBullets.push({
                    x:player.x + player.width - 30,
                    y:player.y + ((player.height/5)*3.5),
                    width: ((64/2)),
                    height: ((14/2)),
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

            // Wave handling
            if(waveCooldown > 0){
                waveCooldown--
            }
            
            // Debug text
            ctx.fillStyle = "white";
            ctx.font = "8px arcadeFont";
            ctx.fillText(`dashCooldown: ${dashCooldown}`, player.x, player.y + player.height + 10)
            ctx.fillText(`playerShootCooldown: ${playerShootCooldown}`, player.x, player.y + player.height + 20)
            ctx.fillText(`blockerTimer: ${blockerTimer}`, player.x, player.y + player.height + 30)
            ctx.fillText(`blockerCooldownTimer: ${blockerCooldownTimer}`, player.x, player.y + player.height + 40)
            ctx.fillText(`blockerOnCooldown? ${blockerOnCooldown}`, player.x, player.y + player.height + 50)
            ctx.fillText(`invulnerable? ${player.invulnerable}`, player.x, player.y + player.height + 60)

            break;
        // Game-over screen code
        case "gameover":
            ctx.fillStyle = "red";
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            ctx.drawImage(document.getElementById("deathScreenShip"), ((canvas.width/2) - (190/2)), ((canvas.height/3) - 80))
            ctx.drawImage(document.getElementById("deathScreenBullet"), ((canvas.width/2) - 220), ((canvas.height/3) - 26), 160/2, 35/2)

            ctx.fillStyle = "white";
            ctx.font = "30px arcadeFont";
            let gameoverText1 = "GAME OVER";
            ctx.fillText(gameoverText1, canvas.width / 2 - (ctx.measureText(gameoverText1).width / 2), canvas.height / 2 + 40);
            let gameoverText2 = "Press Z to Retry";
            let gameoverText3 = "Press X to go to Menu";
            ctx.font = "20px arcadeFont";
            ctx.fillText(gameoverText2, canvas.width / 3, canvas.height / 2 + 120);
            ctx.fillText(gameoverText3, canvas.width / 3, canvas.height / 2 + 160);

            /*
            make the gameplay screen freeze until you press z by making every function of the game stop when you die (via a variable)?
            dunno how I'd make the game over screen look other than the classic video game black screen with "GAME OVER" in big letters and maybe a "Z to retry" & "X to menu" under it?
            */

            break;
    }
}