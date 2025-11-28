let history = [];

function addToHistory(num1, num2, operator, result) {
  history.push({
    operand1: num1,
    operand2: num2,
    operator: operator,
    result: result
  });
}

function add(num1, num2) {
  const result = num1 + num2;
  addToHistory(num1, num2, "+", result);
  return result;
}

function subtract(num1, num2) {
  const result = num1 - num2;
  addToHistory(num1, num2, "-", result);
  return result;
}

function multiply(num1, num2) {
  const result = num1 * num2;
  addToHistory(num1, num2, "*", result);
  return result;
}

function divide(num1, num2) {
  if (num2 === 0) {
    console.log("Error: Cannot divide by zero");
    return null;
  }
  const result = num1 / num2;
  addToHistory(num1, num2, "/", result);
  return result;
}

function displayHistory() {
  if (history.length === 0) {
    console.log("No calculations stored.");
    return;
  }

  for (let item of history) {
    console.log(`${item.operand1} ${item.operator} ${item.operand2} = ${item.result}`);
  }
}

add(10, 5);
subtract(20, 3);
multiply(4, 7);
divide(50, 5);

displayHistory();
