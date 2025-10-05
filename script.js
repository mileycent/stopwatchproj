
//   Declaring the Variables
    let hours = 0;
    let minutes = 0;
    let seconds = 0;
    let timer = null;
    let running = false;

    // Getting the elements by ID from the HTML page
    const display = document.getElementById("display");
    const startStopBtn = document.getElementById("startStopBtn");
    const resetBtn = document.getElementById("resetBtn");
    const statusLabel = document.getElementById("statusLabel");

    // Creating a function to ensure the time is in double digit
    function updateDisplay() {
      let h = hours < 10 ? "0" + hours : hours;
      let m = minutes < 10 ? "0" + minutes : minutes;
      let s = seconds < 10 ? "0" + seconds : seconds;
      display.textContent = `${h}:${m}:${s}`;
    }

    // Creating a function for the increment of hour, secs, mins
    function startTimer() {
      if (running) return;
      running = true;
      statusLabel.textContent = "RUNNING";
      timer = setInterval(() => {
        seconds++;
        if (seconds === 60) {
          seconds = 0;
          minutes++;
        }
        if (minutes === 60) {
          minutes = 0;
          hours++;
        }
        updateDisplay();
      }, 1000);
    }

    
    function stopTimer() {
      clearInterval(timer);
      running = false;
      statusLabel.textContent = "PAUSED";
    }

    function resetTimer() {
      stopTimer();
      hours = 0;
      minutes = 0;
      seconds = 0;
      updateDisplay();
      statusLabel.textContent = "CLEAR";
    }

    startStopBtn.addEventListener("click", () => {
      if (!running) {
        startTimer();
      } else {
        stopTimer();
      }
    });

    resetBtn.addEventListener("click", resetTimer);