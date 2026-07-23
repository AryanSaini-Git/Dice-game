function rollDice() {
  var player1 = Math.floor(Math.random() * 6) + 1;
  var player2 = Math.floor(Math.random() * 6) + 1;

  var heading = document.querySelector("h1");

  if (player1 > player2) {
    heading.innerHTML = "Player 1 Wins!";
  } else if (player1 == player2) {
    heading.innerHTML = "Draw";
  } else {
    heading.innerHTML = "Player 2 Wins";
  }

  var image1 = document.querySelectorAll("img")[0];
  image1.setAttribute("src", "images/dice" + player1 + ".png");

  var image2 = document.querySelectorAll("img")[1];
  image2.setAttribute("src", "images/dice" + player2 + ".png");
}

rollDice(); // roll once on page load

document.getElementById("refresh-btn").addEventListener("click", rollDice); // roll again on click