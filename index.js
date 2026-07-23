
var player1 = (Math.round(Math.random()*6))+1;
var player2 = (Math.round(Math.random()*6))+1;



if(player1>player2){
document.firstElementChild.lastElementChild.querySelector("h1").innerHTML = "Player 1 Wins!";
}
else if(player1 == player2){
document.firstElementChild.lastElementChild.querySelector("h1").innerHTML = "Draw";

}
else{
document.firstElementChild.lastElementChild.querySelector("h1").innerHTML = "Player 2 Wins";

}

var image1source = "images/" + "dice"+ player1 + ".png";
var image1 = document.querySelectorAll("img")[0];
image1.setAttribute("src", image1source);

var image2source = "images/" + "dice"+ player2 + ".png";
var image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src", image2source);


