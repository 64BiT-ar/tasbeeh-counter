document.getElementById("reset").onclick = function () {
  const counterValue = document.querySelector(".tasbeeh-time").textContent;

  if (counterValue !== "0") {
    let ans = window.prompt(`Type "Yes" to reset the counter`);
    ans = ans.toLowerCase();

    if (ans == "yes") {
      document.getElementsByClassName("tasbeeh-time")[0].textContent = "0";
    } else {
      return;
    }
  }
};

document.getElementById("decrement").onclick = function () {
  let num;

  num = document.getElementsByClassName("tasbeeh-time")[0].textContent;

  num = Number(num);

  if (num == 0) {
    return;
  } else {
    document.getElementsByClassName("tasbeeh-time")[0].textContent = --num;
  }
};

document.getElementById("increment").onclick = function () {
  let num = Number(
    document.getElementsByClassName("tasbeeh-time")[0].textContent
  );

  document.getElementsByClassName("tasbeeh-time")[0].textContent = ++num;
};
