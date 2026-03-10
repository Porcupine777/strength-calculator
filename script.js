function round(x) {
    return Math.round(x / 2.5) * 2.5;
}

function roundToHalf(x) {
    return Math.round(x / 0.5) * 0.5;
}

function getOneRm(weight, reps) {

    if (reps == 1)
        return weight;

    let epley = weight * (1 + reps / 30);
    let brzycki = weight / (1.0278 - 0.0278 * reps);
    let oconner = weight * (1 + 0.025 * reps);

    let oneRM = (epley + brzycki + oconner) / 3;

    return Number(oneRM.toFixed(2));
}

function calculateWeight(oneRM, reps) {

    let epley = oneRM / (1 + reps / 30);
    let brzycki = oneRM * (1.0278 - 0.0278 * reps);
    let lander = oneRM / (1 + 0.025 * reps);

    let result = (epley + brzycki + lander) / 3;

    return Number(result.toFixed(2));
}

function writePercent(percent, oneRm) {
    return percent + "% : " + (oneRm * percent / 100).toFixed(2) + " кг\n";
}

function writeReps(reps, oneRm) {

    let weight = calculateWeight(oneRm, reps);

    return weight + " кг на " + reps + "\n";
}

function calculate() {

    let weight = parseFloat(document.getElementById("txtWeight").value);
    let reps = parseInt(document.getElementById("txtReps").value);

    if (isNaN(weight) || isNaN(reps)) {
        alert("Введи коректні дані");
        return;
    }

    let baseWarmup = [
        { percent: 0.20, reps: 12 },
        { percent: 0.40, reps: 6 },
        { percent: 0.50, reps: 4 },
        { percent: 0.60, reps: 2 }
    ];

    let cycle = [
        { week: 1, percent: 0.70, reps: 12 },
        { week: 2, percent: 0.75, reps: 8 },
        { week: 3, percent: 0.85, reps: 5, extraWarmupPercent: 0.70, extraWarmupReps: 2 },
        { week: 4, percent: 0.90, reps: 3, extraWarmupPercent: 0.80, extraWarmupReps: 1 }
    ];

    let oneRM = getOneRm(weight, reps);

    let result = "";

    result += "Орієнтовний 1ПМ: " + oneRM + " кг\n\n";

    for (let i = 95; i >= 60; i -= 5)
        result += writePercent(i, oneRM);

    result += "\n";

    for (let i = 2; i <= 25; i++)
        result += writeReps(i, oneRM);

    result += "\n";

    for (let week of cycle) {

        result += "Тиждень " + week.week + "\n";
        result += "Розминка:\n";

        for (let set of baseWarmup)
            result += round(oneRM * set.percent) + " на " + set.reps + "\n";

        if (week.extraWarmupPercent !== undefined)
            result += round(oneRM * week.extraWarmupPercent) + " на " + week.extraWarmupReps + "\n";

        result += "Робочі:\n";

        result += roundToHalf(calculateWeight(oneRM, week.reps)) + " на " + week.reps + "\n\n";
    }

    document.getElementById("txtResult").textContent = result;
}