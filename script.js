// script.js - separado del HTML y CSS
(function () {
  // Helpers
  function randInt(min, max) { // inclusive
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // DOM refs
  const countInput = document.getElementById('count');
  const rollBtn = document.getElementById('rollBtn');
  const clearBtn = document.getElementById('clearBtn');
  const diceList = document.getElementById('diceList');
  const totalSpan = document.getElementById('total');

  // Roll a single d8
  function rollD8() {
    return randInt(1, 8);
  }

  // Render functions
  function renderDice(values) {
    diceList.innerHTML = ''; // limpia
    values.forEach((v, i) => {
      const div = document.createElement('div');
      div.className = 'die';
      div.setAttribute('role','listitem');
      div.setAttribute('tabindex','0');
      div.dataset.index = i;
      div.textContent = v;
      // allow reroll on click for each die
      div.addEventListener('click', () => {
        const newVal = rollD8();
        values[i] = newVal;
        animateSingleDie(div);
        updateSummary(values);
        // small delay to show changed number after animation
        setTimeout(()=> div.textContent = newVal, 120);
      });
      diceList.appendChild(div);
    });
    // animate all quickly
    animateAllDice();
  }

  function updateSummary(values) {
    const sum = values.reduce((a,b)=>a+b, 0);
    totalSpan.textContent = sum;
  }

  // Animations
  function animateAllDice() {
    const dice = Array.from(diceList.children);
    dice.forEach((die, idx) => {
      // stagger animation
      setTimeout(() => animateSingleDie(die), idx * 60);
    });
  }

  function animateSingleDie(die) {
    die.classList.remove('rollAnim');
    // force reflow to restart animation
    // eslint-disable-next-line no-unused-expressions
    void die.offsetWidth;
    die.classList.add('rollAnim');
    // remove class after animation ends
    setTimeout(() => die.classList.remove('rollAnim'), 300);
  }

  // Main roll action
  function rollAction() {
    let n = parseInt(countInput.value, 10);
    if (Number.isNaN(n) || n < 1) n = 1;
    if (n > 100) n = 100; // to avoid abuse
    const values = new Array(n).fill(0).map(() => rollD8());
    renderDice(values);
    updateSummary(values);
  }

  // Clear UI
  function clearAction() {
    diceList.innerHTML = '';
    totalSpan.textContent = '0';
  }

  // keyboard accessibility: press Enter on input to roll
  countInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      rollAction();
    }
  });

  rollBtn.addEventListener('click', rollAction);
  clearBtn.addEventListener('click', clearAction);

  // init: small auto-roll on load for demo
  document.addEventListener('DOMContentLoaded', () => {
    // no-op if user wants to start empty: do a default roll
    rollAction();
  });
})();