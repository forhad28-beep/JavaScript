const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");

calculateBtn.addEventListener("click", () => {

  const height = Number(heightInput.value);
  const weight = Number(weightInput.value);

  // Validation
  if (height === 0 || weight === 0) {
    result.textContent = "Please enter valid values";
    result.style.color = "red";
    return;
  }

  // Convert cm to meter
  const heightInMeter = height / 100;

  // BMI Formula
  const bmi = weight / (heightInMeter * heightInMeter);

  // Show BMI
  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
    result.style.color = "orange";
  } 
  else if (bmi >= 18.5 && bmi < 25) {
    category = "Normal";
    result.style.color = "green";
  } 
  else if (bmi >= 25 && bmi < 30) {
    category = "Overweight";
    result.style.color = "darkorange";
  } 
  else {
    category = "Obese";
    result.style.color = "red";
  }

  result.innerHTML = `
    BMI: ${bmi.toFixed(2)} <br>
    ${category}
  `;
});