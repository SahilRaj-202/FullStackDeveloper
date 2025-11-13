function calculateAge() {
  let dob = document.getElementById("dob").value;
  let output = document.getElementById("output");

  if (!dob) {
    output.textContent = "⚠️ Please select your Date of Birth!";
    return;
  }

  let dobDate = new Date(dob);
  let today = new Date();

  if (dobDate > today) {
    output.textContent = "⚠️ Date of Birth cannot be in the future!";
    return;
  }

  let years = today.getFullYear() - dobDate.getFullYear();
  let months = today.getMonth() - dobDate.getMonth();
  let days = today.getDate() - dobDate.getDate();

  if (days < 0) {
    months--;
    let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  output.textContent = `🎉 You are ${years} Years, ${months} Months, and ${days} Days old.`;
}
