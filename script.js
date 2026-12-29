'use strict';

// Selecting elements.
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');

const score0Element = document.getElementById('score--0');
const score1Element = document.getElementById('score--1');
const current0Element = document.getElementById('current--0');
const current1Element = document.getElementById('current--1');
const diceEl = document.querySelector('.dice');

// buttons.
const rollBtn = document.querySelector('.btn--roll');
const newBtn = document.querySelector('.btn--new');
const holdBtn = document.querySelector('.btn--hold');

let currentScore;
let scores;
let activePlayer;
let playing;

const init = function () {
  currentScore = 0;
  scores = [0, 0];
  activePlayer = 0;
  playing = true;

  document.getElementById('current--0').textContent = 0;
  document.getElementById('current--1').textContent = 0;

  document.getElementById('score--0').textContent = 0;
  document.getElementById('score--1').textContent = 0;

  diceEl.classList.add('hidden');
  player0El.classList.remove('player--winner')
  player1El.classList.remove('player--winner')
  document.querySelector('.player--1').classList.remove('player--active');
  document.querySelector('.player--0').classList.add('player--active');
};

// starting game.

init();

// Switch player function.
const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

// hiding dice.
diceEl.classList.add('hidden');

// Rolling Functionality.
rollBtn.addEventListener('click', function () {
  if (playing) {
    // 1.Generating a random dice num 1 to 6.
    const dice = Math.trunc(Math.random() * 6) + 1;
    // 2.display a dice.
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;
    // diceEl.setAttribute("src",`dice-${dice}.png`)

    // Check for rolled dice num 1: if true switch to another player.

    if (dice !== 1) {
      currentScore += dice;

      // add score to current.
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      switchPlayer();
    }
  }
});

holdBtn.addEventListener('click', function () {
  if (playing) {
    // 1.Add current Score to active player's score.
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];
    // 2.Check if player's score is >= 100.
    // Finish the Game.
    if (scores[activePlayer] >= 20) {
      playing = false;
      diceEl.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player-active');

      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');

      document.getElementById(`current--${activePlayer}`).textContent = 0;
    } else {
      // Switch to the next player.
      switchPlayer();
    }
  }
});

// New Game Button.
newBtn.addEventListener('click', init);
