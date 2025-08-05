// Words and hints
const wordsWithHints = 
 [
  { word: "0g", hint: "The chain we all love! Starts with 0 and ends with g" },
  { word: "labs", hint: "0G ___ — the builders behind the chain. Starts with l and ends with s" },
  { word: "ai", hint: "Smart tech 0G is built for. Starts with a and ends with i" },
  { word: "node", hint: "Run one to help the network! Starts with n and ends with e" },
  { word: "data", hint: "Fuel for AI and blockchains. Starts with d and ends with a" },
  { word: "fast", hint: "0G is super ___. Starts with f and ends with t" },
  { word: "chain", hint: "Every blockchain has one. Starts with c and ends with n" },
  { word: "token", hint: "You’ll want these in the TGE. Starts with t and ends with n" },
  { word: "build", hint: "What devs do on 0G. Starts with b and ends with d" },
  { word: "eco", hint: "Short for ecosystem. Starts with e and ends with o" },
  { word: "gas", hint: "Used to pay for transactions. Starts with g and ends with s" },
  { word: "drop", hint: "Everyone loves an airdrop! Starts with d and ends with p" },
  { word: "alpha", hint: "Hot info early called real ___. Starts with a and ends with a" },
  { word: "da", hint: "Short for Data Availability. Starts with d and ends with a" },
  { word: "og", hint: "Original gang or our favorite chain? Starts with o and ends with g" },
  { word: "rollup", hint: "A Layer 2 scaling solution. Starts with r and ends with p" },
  { word: "testnet", hint: "Try before mainnet! Starts with t and ends with t" },
  { word: "defungiz", hint: "INFT platform, works great with 0G. Starts with d and ends with z" },
  { word: "farcaster", hint: "Decentralized social app. Starts with f and ends with r" },
  { word: "wallet", hint: "You need one to sign in. Starts with w and ends with t" },
  {
    word: "jaine",
    hint: "Justified AI for Next-Gen Exchange, My waifu,  Starts with j and ends with e"
  },
  {
    word: "gimo",
    hint: "Liquid staking on 0G. Starts with g and ends with o"
  },
  
  {
    word: "euclid",
    hint: "Modular DeFi protocol on 0G. Starts with e and ends with d"
  },
  {
    word: "defai",
    hint: "Decentralized AI movement 0G is powering. Starts with d and ends with i"
  },
  {
    word: "gravity",
    hint: "Zero ___, NFT on 0G, Starts with g and ends with y"
  }
]
;

let wordObj = wordsWithHints[Math.floor(Math.random() * wordsWithHints.length)];
let word = wordObj.word.toUpperCase();
let hint = wordObj.hint;
let guessedLetters = [];
let remainingGuesses = 8;
let score = 0;
let twitterHandle = "";

// DOM elements
const message = document.querySelector(".message");
const wordInProgress = document.querySelector(".word-in-progress");
const guessedLettersElem = document.querySelector(".guessed-letters");
const remainingElem = document.querySelector(".remaining span");
const guessForm = document.querySelector(".guess-form");
const input = document.querySelector(".letter");
const playAgainBtn = document.querySelector(".play-again");
const leaderboardList = document.getElementById("leaderboard-list");

// Hint
function updateHint() {
  const hintElem = document.createElement("p");
  hintElem.textContent = `💡 Hint: ${hint}`;
  hintElem.classList.add("hint");
  wordInProgress.insertAdjacentElement("afterend", hintElem);
}

// Show blanks and correct letters
function updateWordDisplay() {
  let display = "";
  for (let char of word) {
    display += guessedLetters.includes(char) ? `${char} ` : "● ";
  }
  wordInProgress.textContent = display.trim();
}

// Update guessed letters
function updateGuessedLetters(letter) {
  guessedLetters.push(letter);
  guessedLettersElem.innerHTML = guessedLetters.map(l => `<li>${l}</li>`).join("");
}

// Handle win


// function checkWin() {
//   const currentGuess = wordInProgress.textContent.replace(/\s/g, "");
//   if (currentGuess === word) {
//     message.textContent = `🎉 Correct! The word was "${word}".`;
//     score = remainingGuesses * 10;
//     updateScore(score);
//     playAgainBtn.classList.remove("hide");
//     guessForm.classList.add("hide");
//   }
// }

function checkWin() {
  const currentGuess = wordInProgress.textContent.replace(/\s/g, "");
  if (currentGuess === word) {
    message.textContent = `🎉 Correct! The word was "${word}".`;
    
    // Optional: Add a little visual celebration
    message.style.color = "green";
    
    score = remainingGuesses * 10;

    // Wait 2 seconds before updating score and showing Play Again
    setTimeout(() => {
      updateScore(score);
      playAgainBtn.classList.remove("hide");
      guessForm.classList.add("hide");
    }, 2000); // 2000ms = 2 seconds
  }
}



// Submit score to backend
function updateScore(score) {
  fetch("https://guess-0g-gainchainn.onrender.com/update", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: twitterHandle, score })
  }).then(loadLeaderboard);
}

// Leaderboard toggle logic
const leaderboardPopup = document.getElementById("leaderboard-popup");
const openBtn = document.getElementById("open-leaderboard");
const closeBtn = document.getElementById("close-leaderboard");

openBtn.addEventListener("click", () => {
  leaderboardPopup.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  leaderboardPopup.style.display = "none";
});



// Load leaderboard
function loadLeaderboard() {
  fetch("https://guess-0g-gainchainn.onrender.com/leaderboard")
    .then(res => res.json())
    .then(data => {
      leaderboardList.innerHTML = "";
      data.sort((a, b) => b.score - a.score).forEach(user => {
        const li = document.createElement("li");
        li.textContent = `${user.username}: ${user.score} pts`;
 if (user.username === getCookie("twitterUsername")) {
    li.classList.add("current-user");
  }
        leaderboardList.appendChild(li);
      });
    });
}

// Cookies
function setCookie(name, value, days = 30) {
  const expires = new Date(Date.now() + days * 86400000).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/`;
}
function getCookie(name) {
  const match = document.cookie.match(new RegExp(name + "=([^;]+)"));
  return match ? match[1] : null;
}

// Ask username
function askTwitterHandle() {
  const saved = getCookie("twitterUsername");
  if (saved) {
    twitterHandle = saved;
    loadLeaderboard();
    console.log(getCookie("twitterUsername"))
    
  } else {
    const handle = prompt("Enter your Twitter username (for leaderboard):");
    if (handle) {
      twitterHandle = handle;
      setCookie("twitterUsername", handle);
      loadLeaderboard();
    }
  }
}

// Guess form logic
guessForm.addEventListener("submit", e => {
  e.preventDefault();
  const letter = input.value.toUpperCase();

  if (!letter || !/^[A-Z]$/.test(letter)) {
    message.textContent = "Please enter a single valid letter (A-Z).";
  } else if (guessedLetters.includes(letter)) {
    message.textContent = "You already guessed that letter.";
  } else {
    if (!word.includes(letter)) remainingGuesses--;
    updateGuessedLetters(letter);
    updateWordDisplay();
    remainingElem.textContent = remainingGuesses;

    if (remainingGuesses === 0) {
      message.textContent = `😓 Game over! The word was "${word}".`;
      playAgainBtn.classList.remove("hide");
      guessForm.classList.add("hide");
    } else {
      checkWin();
    }
  }

  input.value = "";
  input.focus();
});

playAgainBtn.addEventListener("click", () => window.location.reload());



// Update renderLeaderboard to fill the popup list
function renderLeaderboard(data) {
  const list = document.getElementById("leaderboard-list");
  if (!list) return;

  list.innerHTML = "";
  const sorted = data.sort((a, b) => b.score - a.score);
  sorted.forEach((user, i) => {
    const item = document.createElement("li");
    item.textContent = `${i + 1}. ${user.username} - ${user.score}`;
    console.log("jsjjskjakkakkkkkkkk");
   
    list.appendChild(item);
  });
}


// Start game
updateWordDisplay();
updateHint();
askTwitterHandle();


