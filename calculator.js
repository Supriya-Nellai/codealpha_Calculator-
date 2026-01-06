function append(val) {
  document.getElementById("display").value += val;
}
function clearDisplay() {
  document.getElementById("display").value = "";
}
function AllClear() {
  document.getElementById("display").value = "";
}
function calculate() {
  try {
    const result = Function(
      '"use strict"; return (' + document.getElementById("display").value + ")"
    )();
    document.getElementById("display").value = result;
  } catch {
    alert("Invalid Expression");
    document.getElementById("display").value = "";
  }
}
function Delete() {
  var current = document.getElementById("display").value;
  document.getElementById("display").value = current.slice(0, -1);
}
document.addEventListener("keydown", (e) => {
  if (e.key.match(/[0-9+\-*/%.]/)) {
    e.preventDefault();
    append(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    calculate();
  } else if (e.key === "Backspace") {
    e.preventDefault();
    Delete();
  } else if (e.key === "Escape") {
    e.preventDefault();
    clearAll();
  }
});
