// This tells the app to wait until the button is clicked.
document.getElementById('roll-button').addEventListener('click', function() {
    
    // Get a random number between 0 and 1.
    const rollResult = Math.random();

    let resultText = '';
    let resultClass = '';
    const resultsDisplay = document.getElementById('results-display');
    const rollButton = document.getElementById('roll-button');

    if (rollResult < 0.25) {
        resultText = 'Blue';
        resultClass = 'blue-result';
    } else if (rollResult < 0.5) {
        resultText = 'Yellow';
        resultClass = 'yellow-result';
    } else if (rollResult < 0.75) {
        resultText = 'Red';
        resultClass = 'red-result';
    } else {
        // This is the Chequered Flag option.
        resultText = 'Chequered Flag';
        resultClass = 'chequered-flag';

        // Perform the second roll for the Chequered Flag.
        const chequeredRoll = Math.random();
        let secondResultText = '';

        if (chequeredRoll < 0.2) {
            secondResultText = 'Move +1';
        } else if (chequeredRoll < 0.4) {
            secondResultText = 'Move +2';
        } else if (chequeredRoll < 0.6) {
            secondResultText = 'Change Weather';
        } else if (chequeredRoll < 0.8) {
            secondResultText = 'Damaged Car -1 Blue';
        } else {
            secondResultText = 'Damaged Car -1 Yellow';
        }

        // Add the second result to the display.
        resultText += '<br>' + secondResultText;
    }

    // Display the result, add the class, and hide the button.
    resultsDisplay.innerHTML = resultText;
    resultsDisplay.className = resultClass;
    rollButton.style.display = 'none';

    // Create a new "Roll Again" button.
    const newButton = document.createElement('button');
    newButton.textContent = 'Roll Again';
    newButton.className = 'roll-again-button';
    document.body.appendChild(newButton);

    // When the new button is clicked, reset the app.
    newButton.addEventListener('click', function() {
        resultsDisplay.innerHTML = '';
        resultsDisplay.className = '';
        rollButton.style.display = 'block';
        newButton.remove();
    });
});