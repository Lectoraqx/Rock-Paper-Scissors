const computer = document.querySelector(".computer img");
const player = document.querySelector(".player img");
const computerPoints = document.querySelector(".computerPoints");
const playerPoints = document.querySelector(".playerPoints");
const options = document.querySelectorAll(".options button");
const message = document.querySelector(".message");

// ปุ่มเปลี่ยนภาษา
const langEn = document.getElementById("lang-en");
const langTh = document.getElementById("lang-th");

// ฟังก์ชันการเปลี่ยนภาษา
function changeLanguage(language) {
  if (language === 'en') {
    message.innerText = 'CHOOSE AN OPTION';
    options[0].innerText = 'ROCK';
    options[1].innerText = 'PAPER';
    options[2].innerText = 'SCISSORS';
  } else if (language === 'th') {
    message.innerText = 'เลือกตัวเลือก';
    options[0].innerText = 'ค้อน';
    options[1].innerText = 'กระดาษ';
    options[2].innerText = 'กรรไกร';
  }
}

// ฟังก์ชันที่ใช้เพื่อเลือกภาษาเมื่อกดปุ่ม
langEn.addEventListener("click", () => changeLanguage('en'));
langTh.addEventListener("click", () => changeLanguage('th'));

// ฟังก์ชันเกม
options.forEach((option) => {
  option.addEventListener("click", () => {
    computer.classList.add("shakeComputer");
    player.classList.add("shakePlayer");

    setTimeout(() => {
      computer.classList.remove("shakeComputer");
      player.classList.remove("shakePlayer");

      player.src = "./" + option.innerHTML + "Player.png";

      const choice = ["ROCK", "PAPER", "SCISSORS"];
      let arrayNo = Math.floor(Math.random() * 3);
      let computerChoice = choice[arrayNo];
      computer.src = "./" + computerChoice + "Computer.png";

      let cPoints = parseInt(computerPoints.innerHTML);
      let pPoints = parseInt(playerPoints.innerHTML);

      if (option.innerHTML === "ROCK") {
        if (computerChoice === "PAPER")
          computerPoints.innerHTML = cPoints + 1;
        else if (computerChoice === "SCISSORS")
          playerPoints.innerHTML = pPoints + 1;
      } else if (option.innerHTML === "PAPER") {
        if (computerChoice === "SCISSORS")
          computerPoints.innerHTML = cPoints + 1;
        else if (computerChoice === "ROCK")
          playerPoints.innerHTML = pPoints + 1;
      } else {
        if (computerChoice === "ROCK")
          computerPoints.innerHTML = cPoints + 1;
        else if (computerChoice === "PAPER")
          playerPoints.innerHTML = pPoints + 1;
      }
    }, 900);
  });
});
