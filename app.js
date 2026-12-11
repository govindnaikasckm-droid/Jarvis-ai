
const reply = document.getElementById("reply");
const statusText = document.getElementById("status");
const command = document.getElementById("command");

function speak(text) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = "en-IN";
  voice.rate = 0.95;
  voice.pitch = 0.85;

  window.speechSynthesis.speak(voice);
}

function answer(text) {
  reply.textContent = text;
  speak(text);
}

function processCommand() {
  const original = command.value.trim();

  if (!original) return;

  const text = original.toLowerCase();
  command.value = "";

  if (text.includes("hello") || text.includes("hi jarvis")) {
    answer("Hello sir. I am ready to assist you.");
  }
  else if (text.includes("your name")) {
    answer("My name is JARVIS. Your personal AI assistant.");
  }
  else if (text.includes("how are you")) {
    answer("All systems are functioning normally, sir.");
  }
  else if (text.includes("time")) {
    answer("The current time is " +
      new Date().toLocaleTimeString());
  }
  else if (text.includes("date")) {
    answer("Today's date is " +
      new Date().toLocaleDateString());
  }
  else if (text.includes("open youtube")) {
    answer("Opening YouTube, sir.");
    window.open("https://www.youtube.com", "_blank");
  }
  else if (text.includes("open google")) {
    answer("Opening Google, sir.");
    window.open("https://www.google.com", "_blank");
  }
  else if (text.includes("who created you")) {
    answer("You are building me as your personal assistant.");
  }
  else if (text.includes("help")) {
    answer("Try saying hello, ask for the time, ask my name, or ask me to open YouTube or Google.");
  }
  else {
    answer("I understand your command, sir. My advanced AI brain will be connected in the next development phase.");
  }
}

function listen() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    answer("Voice recognition is unavailable in this browser. Please try Chrome.");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    statusText.textContent = "LISTENING...";
  };

  recognition.onresult = (event) => {
    command.value =
      event.results[0][0].transcript;
    processCommand();
  };

  recognition.onerror = () => {
    statusText.textContent = "VOICE ERROR";
  };

  recognition.onend = () => {
    statusText.textContent = "SYSTEM ONLINE";
  };

  recognition.start();
}

document.getElementById("sendBtn")
  .addEventListener("click", processCommand);

document.getElementById("voiceBtn")
  .addEventListener("click", listen);

command.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    processCommand();
  }
});

answer("Good day, sir. JARVIS is ready.");
