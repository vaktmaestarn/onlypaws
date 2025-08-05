const pictures = [
  { url: "images/cat3.jpg", name: "Rambo", wins: 0 },
  { url: "images/cat1.jpg", name: "Mittens", wins: 0 },
  { url: "images/cat2.jpg", name: "Whiskers", wins: 0 },
  { url: "images/cat4.jpg", name: "Paws", wins: 0 }
];

let currentIndex = 2;
let currentWinner = pictures[0];
let currentChallenger = pictures[1];

function showVote() {
  document.getElementById("left-img").src = currentWinner.url;
  document.getElementById("right-img").src = currentChallenger.url;
  document.getElementById("status").textContent = "";
}

function vote(selected) {
  const winner = selected === 0 ? currentWinner : currentChallenger;
  winner.wins++;

  if (currentIndex < pictures.length) {
    currentWinner = winner;
    currentChallenger = pictures[currentIndex++];
    showVote();
  } else {
      
    document.getElementById("left-img").style.display = "none";
    document.getElementById("right-img").style.display = "none";
    document.querySelector(".vs-text").style.display = "none";
    document.getElementById("status").textContent = `The Winner is: ${winner.name}`;
    document.getElementById("restart-button").style.display = "inline-block";
  

  }
}

window.onload = showVote;
