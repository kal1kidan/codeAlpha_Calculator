let display = document.getElementById("display");
let resultBox = document.createElement("div");
resultBox.id = "live-result";
resultBox.style.color = "#67cbe4ff";  
resultBox.style.fontSize = "18px";
resultBox.style.textAlign = "right";
resultBox.style.marginRight = "20px";
display.insertAdjacentElement("afterend", resultBox);

function isValidExpression(str) {
  return /^[0-9+\-*/.]+$/.test(str) && !/[+\-*/.]$/.test(str);
}

function dothis(char) {
  const last = display.value.slice(-1);

  // Prevent two operators in a row
  if (/[+\-*/.]/.test(char) && /[+\-*/.]$/.test(last)) {
    display.value = display.value.slice(0, -1) + char;
  } else {
    display.value += char;
  }

  showLiveResult();
}

function calculate() {
  try {
    let expr = display.value;
    if (isValidExpression(expr)) {
      let result = eval(expr);
      if (isFinite(result)) {
        display.value = result;
        resultBox.textContent = "";
      } else {
        display.value = "Error";
      }
    } else {
      display.value = "Error";
    }
  } catch {
    display.value = "Error";
  }
}

function clearDisplay() {
  display.value = "";
  resultBox.textContent = "";
}

function showLiveResult() {
  try {
    let expr = display.value;
    if (isValidExpression(expr)) {
      let result = eval(expr);
      resultBox.textContent = "= " + result;
    } else {
      resultBox.textContent = "";
    }
  } catch {
    resultBox.textContent = "";
  }
}

document.addEventListener("keydown", function(event) {
  const key = event.key;
  if (/[0-9+\-*/.]/.test(key)) {
    dothis(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    clearDisplay();
  }
});

