function calculateAge() {
  const dobInput = document.getElementById("dob").value;
  const errorMsg = document.getElementById("error");
  const result = document.getElementById("result");

  errorMsg.textContent = "";
  result.textContent = "";

  if (!dobInput) {
    errorMsg.textContent = "⚠ Please select your Date of Birth!";
    return;
  }

  const birthDate = new Date(dobInput);
  const today = new Date();

  if (birthDate > today) {
    errorMsg.textContent = "⚠ Date of Birth cannot be in the future!";
    return;
  }

  
  let ageYears = today.getFullYear() - birthDate.getFullYear();
  let ageMonths = today.getMonth() - birthDate.getMonth();
  let ageDays = today.getDate() - birthDate.getDate();

  if (ageDays < 0) {
    ageMonths--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    ageDays += prevMonth.getDate();
  }

  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }

  result.textContent = `🎉 Your Age: ${ageYears} Years, ${ageMonths} Months, ${ageDays} Days`;
}
