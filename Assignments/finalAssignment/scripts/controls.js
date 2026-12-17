// Variables
var up = false;
var down = false;
var left = false;
var right = false;
var z = false;
var x = false;
var c = false;
var v = false;
var enter = false;

// Figure out how to prevent the arrow keys from moving the page

document.addEventListener('keydown', function (e) {
    console.log(`Key-Press Event Listener: ${event.key} (Pressed)`);
    if (e.key == 'ArrowUp') {
        up = true;
    }
    if (e.key == 'ArrowDown') {
        down = true;
    }
    if (e.key == 'ArrowLeft') {
        left = true;
    }
    if (e.key == 'ArrowRight') {
        right = true;
    }
    if (e.key == 'z') {
        z = true;
    }
    if (e.key == 'x') {
        x = true;
    }
    if (e.key == 'c') {
        c = true;
    }
    if (e.key == 'v') {
        v = true;
    }
    if (e.key == 'Enter'){
        enter = true
    }
});

document.addEventListener('keyup', function (e) {
    console.log(`Key-Press Event Listener: ${event.key} (Released)`);
        if (e.key == 'ArrowUp') {
        up = false;
    }
    if (e.key == 'ArrowDown') {
        down = false;
    }
    if (e.key == 'ArrowLeft') {
        left = false;
    }
    if (e.key == 'ArrowRight') {
        right = false;
    }
    if (e.key == 'z') {
        z = false;
    }
    if (e.key == 'x') {
        x = false;
    }
    if (e.key == 'c') {
        c = false;
    }
    if (e.key == 'v') {
        v = false;
    }
    if (e.key == 'Enter'){
        enter = false
    }
});