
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
        - Sprites to draw:
            - Enemy
            - Boss Enemy
            - Blocker field


Potential Changes?
    - Make the movement speed tighter?
        - Like, essentially remove the slipperyness of the movement to have more arcade-y controls (acceleration is nonexistent)

Collision ideas:
    - each "object" (player, enemy, bullet, etc) has a "hitbox" property in their array
        - use this information to inform a general collision check?
    - individual hitbox collision checks (pretty much make a playerBullet/enemy collision check, an enemyBullet/player collision check, an enemyBullet/playerBlocker check, etc etc. REALLY not preferred)

How to deal with enemies:
    - Wave system with the "slots" that evenly space them?
        - would take a minute to set up, may not even be worth it
    - Random spawns on a cooldown once a certain limit has been reached?
        - To make it more interesting, every arbitrary enemy milestone (20/40/60 etc), a "boss" enemy appears that give you more points and takes longer to defeat?
*/
// Simple setup
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

var fps = 1000 / 60;
var timer = setInterval(game, fps);

// Variables
var universalVolume = 0.3

// State setter
var states = ["title", "game", "gameover", "credits"];
var states = "title";
var transitionInputBlocker = 0;
var transitionBlockerTimer = 30

    // Screen space allotment
    var hudHeight = 100;
    var playArea = {
        tlx:0,
        tly:0,
        brx:canvas.width,
        bry:canvas.height - hudHeight
    };
    var hudArea = {
        tlx:0,
        tly:canvas.height - hudHeight,
        brx:canvas.width,
        bry:canvas.height
    };
    var playerArea = {
        tlx:0,
        tly:0,
        brx:canvas.width/3,
        bry:canvas.height - hudHeight
    };
    var enemyArea = {
        tlx:(canvas.width/5)*2,
        tly:0,
        brx:canvas.width,
        bry:canvas.height - hudHeight
    };

    // Star stuff
    var starCount = 50;
    var stars = [];
    var starCountExtra = 50;
    var starsExtra = [];

    // SFX
var playerShoot = new Audio("sfx/playerShoot.wav");
var playerHurt = new Audio("sfx/playerHurt.wav");
var playerDeath = new Audio("sfx/playerDeath.wav");
var playerDash = new Audio("sfx/playerDash.wav");
var playerBlockerRecharged = new Audio("sfx/playerBlockerRecharged.wav");
var playerBlockerDepleted = new Audio("sfx/playerBlockerDepleted.wav");
var playerBlockerActive = new Audio("sfx/playerBlockerActive.wav");
var playerBlockerBulletEat = new Audio("sfx/playerBlockerBulletEat.wav");

var enemyDeath = new Audio("sfx/enemyDeath.wav");

    // Defining play area/HUD area
var hudHeight = 100;
var playArea = {tlx:0, tly:0, brx:canvas.width, bry:(canvas.height - hudHeight), width:canvas.width, height:(canvas.height - hudHeight)};
var hudArea = {tlx:0, tly:(canvas.height - hudHeight), brx:canvas.width, bry:canvas.height, width:canvas.width, height:hudHeight};

// Player
var startPoint = {x:100,y:(playArea.height/2)};
var player = {
    image:document.getElementById("playerSprite"),
    x:0,
    y:0,
    moveX:0,
    moveY:0,
    width: 66,
    height: 36,
    isDead: false,
    ammo: 0,
    health: 3,
    score: 0,
    enemiesKilled: 0,
};

var invulnerable = false;
var invulnerableTimer = 0;
var dashCooldown = 0;
var acceleration = 0.4;
var friction = 0.95;

var bullets = [];
var playerShootCooldown = 0;

var blocker = {
    image:document.getElementById("blocker"),
    x: 0,
    y: 0,
    width: 30,
    height: 64,
    drawBlocker: function(){
        ctx.drawImage(blocker.image, blocker.x, blocker.y, blocker.width, blocker.height)
    },
    overlaps: function(obj){
        if(obj == undefined){
            return false;
        }
        if(
            (this.x < obj.x + obj.width &&
            this.x + this.width > obj.x &&
            this.y < obj.y + obj.height &&
            this.y + this.height > obj.y)
        ){
            return true;
        }
        else{
            return false;
        }
    }
};

var blockerOnCooldown = false;
var blockerCooldownTimer = 0;
var blockerTimer = 0;

// Enemies
var maxEnemies = 3;
var enemies = [];
var wave = 0;
var waveCooldown = 300;
var enemyDeaths = 0;
var bossWaveNext = false;
var shouldEnemiesSpawn = true;

var enemyBullets = [];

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

    // Enemy creation
function createEnemy(){
    var enemy = {
        image:document.getElementById("enemySprite"),
        x:0,
        y:0,
        width: 64,
        height: 28,
        drawEnemy: function(){
            ctx.drawImage(enemy.image, enemy.x, enemy.y, enemy.width, enemy.height)
        },
    };
    return enemy;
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

function gameReset(){
    player.health = 3;
    player.enemiesKilled = 0;
    invulnerable = false;
    player.ammo = 0;
    player.isDead = false;
    player.score = 0;
    player.moveX = 0;
    player.moveY = 0;

    wave = 0;
    waveCooldown = 300;
    maxEnemies = 3;
    enemyDeaths = 0;
    enemies.length = 0;
    shouldEnemiesSpawn = true;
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
            if(transitionInputBlocker > 0){
                transitionInputBlocker--
            }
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
            ctx.font = "15px arcadeFont";
            ctx.fillText("Press C to view the Credits", canvas.width / 2 - (ctx.measureText("Press C to view the Credits").width / 2), canvas.height - 60);

            if(transitionInputBlocker === 0){
                if(z){
                    transitionInputBlocker = transitionBlockerTimer
                    gameReset();
                    switchScenes("game");
                }
                if(c){
                    transitionInputBlocker = transitionBlockerTimer
                    switchScenes("credits")
                }
            }

            break;
        // Game screen code
        case "game":
            if(transitionInputBlocker > 0){
                transitionInputBlocker--
            }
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
            for(var d = bullets.length -1; d >= 0; d--){
                var bullet = bullets[d];
                
                var cullingList = [];

                bullet.x += bullet.speed;
                    
                for(e = 0; e < maxEnemies; e++){
                    var enemy = enemies[e];
                    // Part of the collision issue may be instances like this where I'm calling an "if" inside a "for" inside a "for".
                    if(bullet.overlaps(enemy)){
                        bullets.splice(d, 1);
                        enemyDeath.currentTime = 0;
                        enemyDeath.volume = universalVolume
                        enemyDeath.play();
                        enemyDeaths++
                        player.enemiesKilled++;
                        player.score += 100;
                        cullingList.push(e)
                    }
                }

                for(var l = 0; l < cullingList.length; l++){
                    enemies.splice(cullingList[l], 1);
                }

                if(bullet.x > canvas.width + bullet.width){
                    bullets.splice(d, 1);
                    console.log("Bullet left screen and was deleted.")
                    continue;
                }
                
                ctx.drawImage(bullet.image, bullet.x, bullet.y, bullet.width, bullet.height)
            }

            // Blocker function
            if(player.isDead == false){
                if(blockerTimer != 250){
                    if(x && blockerCooldownTimer === 0 && blockerTimer < 250){
                        blockerTimer++
                        blocker.x = (player.x + player.width + 5)
                        blocker.y = (player.y + (player.height/2) - (blocker.height/2))
                        blocker.drawBlocker()
                    }
                    if(x == false && blockerTimer < 250 && blockerTimer > 0){
                        player.blockerActive = false
                        blockerTimer--
                    }
                }
                else if(blockerTimer === 250 && blockerOnCooldown == false){
                    blockerCooldownTimer = 250
                    blockerOnCooldown = true
                    playerBlockerDepleted.currentTime = 0;
                    playerBlockerDepleted.volume = universalVolume
                    playerBlockerDepleted.play();
                }
                else if(blockerCooldownTimer > 0 && blockerOnCooldown == true){
                    blockerCooldownTimer--
                }
                else if(blockerCooldownTimer === 0 && blockerOnCooldown == true){
                    blockerOnCooldown = false
                    blockerTimer = 0
                    playerBlockerRecharged.currentTime = 0;
                    playerBlockerRecharged.volume = universalVolume
                    playerBlockerRecharged.play();
                }
            }
            
            // Drawing player/enemies
            // Spawning player
            ctx.drawImage(player.image, player.x, player.y, player.width, player.height)

            // Spawning Enemies
            if(waveCooldown > 0){
                waveCooldown--
            }

            if(shouldEnemiesSpawn == true && waveCooldown === 0){
                for(var e = 0; e < maxEnemies; e++){
                    enemies[e] = createEnemy();
                    enemies[e].x = rand(enemyArea.tlx, enemyArea.brx - enemies[e].width)
                    enemies[e].y = rand(enemyArea.tly, enemyArea.bry - enemies[e].height)
                    console.log(enemies[e].x)
                };
                shouldEnemiesSpawn = false;
            }


            if(waveCooldown === 0){
                for (var e = 0; e < enemies.length; e++) {
                    enemies[e].drawEnemy();
                    if (enemies[e].x < 0) {
                        enemies[e].x = canvas.width - (Math.random() * enemyArea.tlx)
                        enemies[e].y = (Math.random() * playArea.bry)
                    }
    
                    if(Math.random() < 0.01 && !player.isDead){
                        enemyBullets.push({
                            x: (enemies[e].x - 5),
                            y: (enemies[e].y + (enemies[e].height/2) + 5),
                            width: ((64/2)),
                            height: ((14/2)),
                            speed: 32,
                            image: document.getElementById("enemyBullet"),
                            overlaps: function(obj){
                                if(obj == undefined){
                                    return false;
                                }
                                if(
                                    (this.x < obj.x + obj.width &&
                                    this.x + this.width > obj.x &&
                                    this.y < obj.y + obj.height &&
                                    this.y + this.height > obj.y)
                                ){
                                    return true;
                                }
                                else{
                                    return false;
                                }
                            }
                        });
                        playerShoot.currentTime = 0;
                        playerShoot.volume = 0.1
                        playerShoot.play();
                    }
                }
    
                for(var eb = enemyBullets.length - 1; eb >= 0; eb--){
                    var enBul = enemyBullets[eb];

                    enBul.x -= enBul.speed;
    
                    if(enBul.x < 0){
                        enemyBullets.splice(eb, 1);
                        continue;
                    }

                    if(enBul.overlaps(player) && !invulnerable){
                        enemyBullets.splice(eb, 1);
                        player.health--
                        invulnerableTimer = 30
                        playerHurt.currentTime = 0;
                        playerHurt.volume = universalVolume
                        playerHurt.play();
                        continue;
                    }

                    if(x && blockerCooldownTimer === 0 && blockerTimer < 250 && blocker.overlaps(enBul)){
                        enemyBullets.splice(eb, 1);
                        player.ammo++
                        playerBlockerBulletEat.currentTime = 0;
                        playerBlockerBulletEat.volume = universalVolume
                        playerBlockerBulletEat.play();
                    }
    
                    ctx.drawImage(enBul.image, enBul.x, enBul.y, enBul.width, enBul.height)
                }
            }

            if(enemyDeaths == maxEnemies){
                waveCooldown = 300;
                wave++
                maxEnemies += 1;
                enemyDeaths = 0;
                shouldEnemiesSpawn = true
            }

        // Drawing HUD
            ctx.fillStyle = "black";
            ctx.fillRect(hudArea.tlx, hudArea.tly, canvas.width, hudArea.bry);
            ctx.strokeStyle = "white";
            ctx.lineWidth = 3;
            ctx.strokeRect(hudArea.tlx, hudArea.tly, canvas.width, hudArea.bry)
            ctx.fillStyle = "white";
            ctx.font = "30px arcadeFont";
            ctx.fillText("HP:", hudArea.tlx + 15, hudArea.tly + 38)
            if(player.health >= 1){
                ctx.drawImage(healthPip.image, hudArea.tlx, hudArea.tly + 50)
            }
            if(player.health >= 2){
                ctx.drawImage(healthPip.image, hudArea.tlx + healthPip.width, hudArea.tly + 50)
            }
            if(player.health >= 3){
                ctx.drawImage(healthPip.image, hudArea.tlx + (healthPip.width * 2), hudArea.tly + 50)
            }
            
            // Text spacing variable
            var hTS = 100
            ctx.fillText("AMMO:", hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS, hudArea.tly + 38)
            ctx.fillText(`${player.ammo}`, hudArea.tlx + 15 + ctx.measureText(`HP:`).width + hTS, hudArea.tly + 38 + 45)
            ctx.fillText("KILLS:", hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS + ctx.measureText("AMMO:").width + hTS, hudArea.tly + 38)
            ctx.fillText(`${player.enemiesKilled}`, hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS + ctx.measureText("AMMO:").width + hTS, hudArea.tly + 38 + 45)
            ctx.fillText("SCORE:", hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS + ctx.measureText("AMMO:").width + hTS + ctx.measureText("WAVE:").width + 220, hudArea.tly + 38)
            ctx.fillText(`${player.score}`, hudArea.tlx + 15 + ctx.measureText("HP:").width + hTS + ctx.measureText("AMMO:").width + hTS + ctx.measureText("WAVE:").width + 220, hudArea.tly + 38 + 45)
        
        // Functional code
            // Screen boundaries
            if(player.x < 0){
                player.x = 0
                player.moveX = 0
            }
            if(player.y < 0){
                player.y = 0
                player.moveY = 0
            }
            if(player.x + player.width > playerArea.brx){
                player.x = playerArea.brx - player.width
                player.moveX = 0
            }
            if(player.y + player.height > playArea.bry){
                player.y = playArea.bry - player.height
                player.moveY = 0
            }

            // Moving player
            if(player.isDead == false){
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
            }

            player.moveX *= friction
            player.moveY *= friction

            player.x += player.moveX
            player.y += player.moveY
            
            // Dash code (hopefully)
            var dashSpeed = 8
            var setInvulnerable = 35
            if(dashCooldown > 0){
                dashCooldown--
            }
            
            if(player.isDead == false){
                if(c && (up || down) && player.ammo >= 2 && dashCooldown === 0){
                    player.ammo-=2;
                    dashCooldown = 60;
                    if(up){
                        console.log(`Dashed UP with ${player.ammo} ammo remaining!`)
                        player.moveY = Math.abs(player.moveY) * -1
                        player.moveY = player.moveY -= dashSpeed
                        invulnerableTimer += setInvulnerable
                        playerDash.currentTime = 0;
                        playerDash.volume = universalVolume
                        playerDash.play();
                        
                    }
                    else if (down){
                        console.log(`Dashed DOWN with ${player.ammo} ammo remaining!`)
                        player.moveY = Math.abs(player.moveY)
                        player.moveY = player.moveY += dashSpeed
                        invulnerableTimer += setInvulnerable
                        playerDash.currentTime = 0;
                        playerDash.volume = universalVolume
                        playerDash.play();
                    }
    
                }
            }
            
            if(invulnerableTimer > 0){
                player.image = document.getElementById("playerSpriteInv")
                invulnerable = true
                invulnerableTimer--
            }
            else if(invulnerableTimer === 0){
                player.image = document.getElementById("playerSprite")
                invulnerable = false
            }

            // if(invulnerable){
            // }
            // else if(!invulnerable){
            // }

            // Shooting code
            if(playerShootCooldown > 0){
                playerShootCooldown--
            }
            
            // Order of checks during collision
                // checking left of the right
                // checking right of the left
                //  checking above the bottom
                // checking below the top


            if(!player.isDead){
                if(transitionInputBlocker === 0){
                    if(z && playerShootCooldown === 0 && player.ammo > 0){
                        bullets.push({
                            x: (player.x + player.width - 30),   
                            y: (player.y + ((player.height/5)*3.5)),
                            width: ((64/2)),
                            height: ((14/2)),
                            speed: 32,
                            image:document.getElementById("playerBullet"),
                            overlaps: function(obj){
                                // Something's happening here, something's been dereferenced and it isn't working correctly. This is just a temporary workaround.
                                /*
                                Apparently, this is somewhat of a good fix! Not the most optimized of a fix, sure, but a decent fix nonetheless!
                                The only issue with it is that, eventually, the game will run out of memory to store objects in.
                                Say I have an array of 10 bullets; if one is spliced, it doesn't actually remove the bullet, it just decrements the array to 9. The error seems to be occurring because it tries to read the 10th entry to the list and it doesn't exist, crashing the game.
                                What this "duct tape" does is make it so that it skips the problematic objects and correctly checks the collision.
                                In the future, I'd love to figure out how to fix it, but for now, the somewhat odd solution it is!
                                */
                                if(obj == undefined){
                                    return false;
                                }
                                if(
                                    (this.x < obj.x + obj.width &&
                                    this.x + this.width > obj.x &&
                                    this.y < obj.y + obj.height &&
                                    this.y + this.height > obj.y)
                                ){
                                    return true;
                                }
                                else{
                                    return false;
                                }
                            }
                        });
                        playerShoot.currentTime = 0;
                        playerShoot.volume = universalVolume
                        playerShoot.play();
                        playerShootCooldown = 10;
                        player.ammo--
                        console.log(`Shot fired! Your remaining ammo count is: ${player.ammo}!`)
                    }
                    else if(z && player.ammo === 0){
                        console.log("Hey dummy, you're outta ammo!")
                    }
                }
            }

            // Death code
            if(player.health === 0 && !player.isDead){
                if(!player.isDead){
                    playerDeath.currentTime = 0;
                    playerDeath.volume = universalVolume
                    playerDeath.play();
                    player.moveY = 0
                    player.moveX = 0
                    player.isDead = true
                }
            }

            if(player.health === 0 && player.isDead){
                ctx.drawImage(document.getElementById("explosion"), player.x, player.y - 10, 66, 66)
            }

            if(player.isDead && z && transitionInputBlocker == 0){
                transitionInputBlocker = transitionBlockerTimer
                switchScenes("gameover")
            }

            // Wave handling
            if(waveCooldown > 0){
                waveCooldown--
            }
            
            /*
            // Debug text; un-comment to enable!
            ctx.fillStyle = "white";
            ctx.font = "8px arcadeFont";
            ctx.fillText(`player.moveY: ${player.moveY}`, player.x, player.y + player.height + 10)
            ctx.fillText(`dashCooldown: ${dashCooldown}`, player.x, player.y + player.height + 20)
            ctx.fillText(`playerShootCooldown: ${playerShootCooldown}`, player.x, player.y + player.height + 30)
            ctx.fillText(`blockerTimer: ${blockerTimer}`, player.x, player.y + player.height + 40)
            ctx.fillText(`blockerCooldownTimer: ${blockerCooldownTimer}`, player.x, player.y + player.height + 50)
            ctx.fillText(`blockerOnCooldown? ${blockerOnCooldown}`, player.x, player.y + player.height + 60)
            ctx.fillText(`invulnerable? ${invulnerable}`, player.x, player.y + player.height + 70)
            ctx.fillText(`invulnerableTimer: ${invulnerableTimer}`, player.x, player.y + player.height + 80)
            ctx.fillText(`player.isDead? ${player.isDead}`, player.x, player.y + player.height + 90)
            ctx.fillText(`transitionInputBlocker: ${transitionInputBlocker}`, player.x, player.y + player.height + 100)
            
            ctx.fillText(`waveCooldown: ${waveCooldown}`, 10, 20)
            ctx.fillText(`wave: ${wave}`, 10, 30)
            ctx.fillText(`maxEnemies: ${maxEnemies}`, 10, 40)
            ctx.fillText(`enemies.length: ${enemies.length}`, 10, 50)
            ctx.fillText(`enemyDeaths: ${enemyDeaths}`, 10, 60)
            ctx.fillText(`enemyDeaths = maxEnemies? ${enemyDeaths == maxEnemies}`, 10, 70)
            ctx.fillText(`shouldEnemiesSpawn? ${shouldEnemiesSpawn}`, 10, 80)

            ctx.strokeStyle = "red"
            ctx.strokeRect(enemyArea.tlx, enemyArea.tly, enemyArea.brx, enemyArea.bry)
            ctx.strokeStyle = "green"
            ctx.strokeRect(playerArea.tlx, playerArea.tly, playerArea.brx, playerArea.bry)
            */

            break;
        // Game-over screen code
        case "gameover":
            if(transitionInputBlocker > 0){
                transitionInputBlocker--
            }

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

            if(transitionInputBlocker === 0){
                if (z) {
                    transitionInputBlocker = transitionBlockerTimer
                    gameReset();
                    switchScenes("game");
                }
                if (x) {
                    transitionInputBlocker = transitionBlockerTimer
                    switchScenes("title");
                }
            }

            break;
        
        case "credits":
            if(transitionInputBlocker > 0){
                transitionInputBlocker--
            }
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
            ctx.fillStyle = "rgba(0,0,0,0.5)";
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            // Title Text
            ctx.fillStyle = 'white';
            ctx.font = "30px arcadeFont";
            let creditsText = "RETURN TO SHOOTER - CREDITS";
            ctx.fillText(creditsText, 20, 60);
            ctx.font = "20px arcadeFont";
            let credits1 = "Code: Colton Sylvia (help from Jordan)";
            let credits2 = "Some small snippets borrowed from Lukas (a classmate)";
            let credits3 = "Sprites: Colton Sylvia";
            let credits4 = "SFX: Toby Fox (taken from UNDERTALE)";
            let credits5 = "This game was made as my final project for my HTML and";
            let credits6 = "Javascript class during term one of classes at NEIT.";
            let credits7 = "It was a weird project to make, but ultimately I feel like";
            let credits8 = "I succeeded in its creation.";
            let credits9 = "I think I like game development, even when things go ";
            let credits10 = "wrong in the most confusing ways possible.";
            let credits11 = "Press Z to go back to Title";
            ctx.fillText(credits1, 20, 120)
            ctx.fillText(credits2, 20, 120 + 30)
            ctx.fillText(credits3, 20, 120 + 60)
            ctx.fillText(credits4, 20, 120 + 90)
            ctx.fillText(credits5, 20, 120 + 90 + 60)
            ctx.fillText(credits6, 20, 120 + 90 + 60 + 30)
            ctx.fillText(credits7, 20, 120 + 90 + 60 + 60)
            ctx.fillText(credits8, 20, 120 + 90 + 60 + 90)
            ctx.fillText(credits9, 20, 120 + 90 + 60 + 120)
            ctx.fillText(credits10, 20, 120 + 90 + 60 + 150)
            ctx.fillText(credits11, 20, 120 + 90 + 60 + 150 + 60)

            if(transitionInputBlocker === 0){
                if (z) {
                    transitionInputBlocker = transitionBlockerTimer
                    switchScenes("title");
                }
            }

            /*
            Make the titlescreen scroll stars (2 levels of depth w/ a semitransparent black square in between?) 
            */

            break;
    }
}