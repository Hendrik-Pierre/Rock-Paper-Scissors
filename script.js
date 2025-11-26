
function createButtons() {
  const buttonDiv = document.getElementById('button-div'); 

  
  const moves = ['Rock', 'Paper', 'Scissors'];

  
  moves.forEach(function(move) { 
    const button = document.createElement('button'); 
    button.textContent = move; 
    
    
    button.addEventListener('click', function() {
      playGame(move); 
    });

    buttonDiv.appendChild(button); 
  });
}


function playGame(playerMove) {
      const randomNumber = Math.random();
      
      let computerMove = '';
      
      if (randomNumber >= 0 && randomNumber < 1 / 3) {
        computerMove = 'Rock';
      } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
        computerMove = 'Paper';
      } else {
        computerMove = 'Scissors';
      }

      let result = '';

      if (playerMove === computerMove) {
        result = 'Tie.';
      } else if (
        (playerMove === 'Rock' && computerMove === 'Scissors') ||
        (playerMove === 'Paper' && computerMove === 'Rock') ||
        (playerMove === 'Scissors' && computerMove === 'Paper')
      ) {
        result = 'You win.';
      } else {
        result = 'You lose.';
      }

      alert(`You picked: ${playerMove}. Computer picked: ${computerMove}. ${result}`);
    }

    createButtons();