document.addEventListener('DOMContentLoaded', () => {
    const energyClassDisplay = document.getElementById('energy-class');
    const inputs = document.querySelectorAll('input, select');
    let weights = {};

    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            weights = data;
            calculateEnergyClass();
        });

    const getConstructionYearWeight = (year) => {
        if (year <= 1960) {
            return weights['construction-year']['1950-1960'];
        } else if (year <= 1990) {
            return weights['construction-year']['1961-1990'];
        } else if (year <= 2010) {
            return weights['construction-year']['1991-2010'];
        } else {
            return weights['construction-year']['2011-2024'];
        }
    };

    const calculateEnergyClass = () => {
        let score = 0;
        inputs.forEach(input => {
            if (input.type === 'range') {
                if (input.id === 'construction-year') {
                    score += getConstructionYearWeight(parseInt(input.value));
                } else if (input.id === 'typology' || input.id === 'exposed-facades') {
                    score -= parseInt(input.value);
                } else {
                    score += parseInt(input.value);
                }
            } else if (input.tagName === 'SELECT') {
                const selectedOption = input.options[input.selectedIndex];
                if (weights[input.id] && weights[input.id][selectedOption.value]) {
                    score += weights[input.id][selectedOption.value];
                }
            }
        });

        if (score > 90) {
            energyClassDisplay.textContent = 'A+';
            energyClassDisplay.parentElement.style.backgroundColor = '#4CAF50';
        } else if (score > 80) {
            energyClassDisplay.textContent = 'A';
            energyClassDisplay.parentElement.style.backgroundColor = '#8BC34A';
        } else if (score > 70) {
            energyClassDisplay.textContent = 'B';
            energyClassDisplay.parentElement.style.backgroundColor = '#CDDC39';
        } else if (score > 60) {
            energyClassDisplay.textContent = 'C';
            energyClassDisplay.parentElement.style.backgroundColor = '#FFEB3B';
        } else if (score > 50) {
            energyClassDisplay.textContent = 'D';
            energyClassDisplay.parentElement.style.backgroundColor = '#FFC107';
        } else if (score > 40) {
            energyClassDisplay.textContent = 'E';
            energyClassDisplay.parentElement.style.backgroundColor = '#FF9800';
        } else if (score > 30) {
            energyClassDisplay.textContent = 'F';
            energyClassDisplay.parentElement.style.backgroundColor = '#F44336';
        } else {
            energyClassDisplay.textContent = 'G';
            energyClassDisplay.parentElement.style.backgroundColor = '#D32F2F';
        }
    };

    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.type === 'range') {
                const valueDisplay = document.getElementById(`${input.id}-value`);
                if (valueDisplay) {
                    if (input.id === 'typology') {
                        valueDisplay.textContent = `T${input.value}`;
                    } else {
                        valueDisplay.textContent = input.value;
                    }
                }
            }
            calculateEnergyClass();
        });
    });
});
