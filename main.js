const display = document.querySelector(".bg-slate-950");

display.innerHTML = `
  <div id="screen" class="text-white text-4xl h-full flex items-center justify-end px-4 overflow-hidden">
    0
  </div>
`;

const screen = document.getElementById("screen");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent.trim();

    if (value === "C") {
      expression = "";
      screen.textContent = "0";
    }

    else if (value === "DEL") {
      expression = expression.slice(0, -1);
      screen.textContent = expression || "0";
    }

    else if (value === "=") {
      try {
        expression = eval(expression).toString();
        screen.textContent = expression;
      } catch {
        screen.textContent = "Error";
        expression = "";
      }
    }

    else {
      expression += value;
      screen.textContent = expression;
    }
  });
});