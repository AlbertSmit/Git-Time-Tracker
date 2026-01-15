const readline = require('readline');

const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
let interval = null;
let text = '';
let index = 0;

function startSpinner(spinnerText) {
  text = spinnerText;
  index = 0;
  
  interval = setInterval(() => {
    readline.cursorTo(process.stdout, 0);
    process.stdout.write(`${frames[index]} ${text}`);
    index = (index + 1) % frames.length;
  }, 80);
}

function stopSpinner(message) {
  if (interval) {
    clearInterval(interval);
    interval = null;
  }
  readline.cursorTo(process.stdout, 0);
  process.stdout.clearLine(0);
  if (message) {
    console.log(message);
  }
}

function updateSpinner(newText) {
  text = newText;
}

module.exports = {
  start: startSpinner,
  stop: stopSpinner,
  update: updateSpinner
};
