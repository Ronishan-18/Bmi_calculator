function calculateBMI() {
    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;
    let result = document.getElementById("result");

    if (height === "" || weight === "") {
        result.innerHTML = "Please enter height and weight";
        return;
    }

    height = height / 100; // convert cm to meters
    let bmi = weight / (height * height);
    bmi = bmi.toFixed(2);

    let status = "";

    if (bmi < 18.5) {
        status = "Underweight";
    } else if (bmi < 24.9) {
        status = "Normal weight";
    } else if (bmi < 29.9) {
        status = "Overweight";
    } else {
        status = "Obese";
    }

    result.innerHTML = `Your BMI is ${bmi} (${status})`;
}
