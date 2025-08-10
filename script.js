function checkDays() {
  const input = document.getElementById("monthInput").value.trim();
  const number = Number(input);
  const resultBox = document.getElementById("result");

  if (isNaN(number) || number < 1 || number > 12) {
    resultBox.textContent = "❌ Please enter a valid month number (1–12)";
    resultBox.className = "result error";
  } else if ([1, 3, 5, 7, 8, 10, 12].includes(number)) {
    resultBox.textContent = `✅ Month ${number} has 31 days.`;
    resultBox.className = "result success";
  } else if ([4, 6, 9, 11].includes(number)) {
    resultBox.textContent = `✅ Month ${number} has 30 days.`;
    resultBox.className = "result success";
  } else if (number === 2) {
    resultBox.textContent = `✅ Month 2 has 28 days (29 in leap year).`;
    resultBox.className = "result success";
  }
}
