document.getElementById("emiForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let amount = parseFloat(document.getElementById("amount").value);
  let rate = parseFloat(document.getElementById("rate").value) / 12 / 100;
  let months = parseInt(document.getElementById("months").value);

  // EMI formula: [P x R x (1+R)^N] / [(1+R)^N-1]
  let emi = (amount * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);

  document.getElementById("result").innerText = 
    "Your Monthly EMI is: ₹" + emi.toFixed(2);
});
