let space = document.querySelector(".space");

let numBtns = document.querySelectorAll(".btn");

for (let btn of numBtns) {
  btn.addEventListener("click", () => {
    space.textContent = space.textContent + btn.textContent;
  });
}

let resetBtn = document.querySelector(".reset");

resetBtn.addEventListener("click", () => {
  space.textContent = "";
});

let delBtn = document.querySelector(".del");

delBtn.addEventListener("click", () => {
  let newS = space.textContent.slice(0, -1);
  space.textContent = newS;
});

let equalBtn = document.querySelector(".equal");

equalBtn.addEventListener("click", Operate);

function Operate() {
  let exp = space.textContent;

  let nums = [];
  let operators = [];
  let tempNum = "";

  for (let char of exp) {
    if ("0123456789.".includes(char)) {
      tempNum += char;
    } else if ("+-*/%".includes(char)) {
      nums.push(Number(tempNum));
      operators.push(char);
      tempNum = "";
    }
  }
  nums.push(Number(tempNum));

  for (let i = 0; i < operators.length; i++) {
    if (operators[i] === "*" || operators[i] === "/" || operators[i] === "%") {
      let res = nums[i];
      let nextNum = nums[i + 1];
      let op = operators[i];
      if (op === "*") {
        res *= nextNum;
      } else if (op === "/") {
        if (nextNum === 0) {
          space.textContent = "Error: Division by zero";
          return;
        } else {
          res /= nextNum;
        }
      } else if (op === "%") {
        if (nextNum === 0) {
          space.textContent = "Error: Division by zero";
          return;
        } else {
          res %= nextNum;
        }
      }

      nums.splice(i, 2, res);
      operators.splice(i, 1);
      i--;
    }
  }
  let result = nums[0];
  for (let i = 0; i < operators.length; i++) {
    let op = operators[i];
    let nextNum = nums[i + 1];

    if (op === "+") {
      result += nextNum;
    } else if (op === "-") {
      result -= nextNum;
    }
  }
  result = Math.round(result * 1000000) / 1000000;
  space.textContent = result + "";
}
