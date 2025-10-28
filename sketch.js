//custom variables for y-coordinate of sun and horizon

let sunHeight //sun follows y-coordinate of mouse
let horizon = 200 // horizon is not changin, so a reference point

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(0); //background is black in color

  // sun follows y-coridinate of mouse
  sunHeight = mouseY 

  // light blue background if sun is above horizon
  if(sunHeight < horizon) {  // checks if it is daytime
    background("lightblue");
  }

// sun 
fill("yellow")
circle(200, sunHeight, 160);

//draw line for horizon
stroke("green")
line(0, horizon, 400, horizon);

}
