alert("RIMBU AI JavaScript Loaded!");
const statusEl = document.getElementById("status");
const transcript = document.getElementById("transcript");
const reply = document.getElementById("reply");
const listenBtn = document.getElementById("listen");
const speakBtn = document.getElementById("speak");

let lastReply = "হ্যালো! আমি রিম্বু এআই। কীভাবে সাহায্য করতে পারি?";
let recognition = null;
let listening = false;

function status(text) {
  if (statusEl) statusEl.textContent = text;
}

function say(text) {
  lastReply = text;

  if (window.RimbuNative?.speak) {
    window.RimbuNative.speak(text);
    return;
  }

  if (!("speechSynthesis" in window)) {
    status("Voice output পাওয়া যাচ্ছে না");
    return;
  }

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "bn-BD";
  utterance.rate = 0.9;
  utterance.pitch = 1;

  speechSynthesis.speak(utterance);
}

function answer(text) {
  const q = text.toLowerCase();
  let a;

  if (q.includes("তোমার নাম") || q.includes("নাম কি")) {
    a = "আমার নাম রিম্বু এআই। আমি তোমার ব্যক্তিগত সহকারী।";
  } else if (q.includes("হ্যালো") || q.includes("hello")) {
    a = "হ্যালো বন্ধু! আমি রিম্বু এআই।";
  } else if (q.includes("সময়") || q.includes("time")) {
    a = "এখন সময় " +
      new Date().toLocaleTimeString("bn-BD");
  } else if (q.includes("তারিখ")) {
    a = "আজ " + new Date().toLocaleDateString("bn-BD");
  } else if (q.includes("youtube")) {
    a = "ইউটিউব খুলছি।";
    if (window.RimbuNative?.openApp) {
      window.RimbuNative.openApp("youtube");
    } else {
      window.open("https://youtube.com", "_blank");
    }
  } else if (q.includes("chrome")) {
    a = "ক্রোম খুলছি।";
    if (window.RimbuNative?.openApp) {
      window.RimbuNative.openApp("chrome");
    } else {
      window.open("https://google.com", "_blank");
    }
  } else {
    a = "তোমার কথা শুনেছি: " + text +
      "। অনলাইন AI সার্ভার যুক্ত হলে আরও বুদ্ধিমান উত্তর দিতে পারব।";
  }

  if (reply) reply.textContent = a;
  status("উত্তর দিচ্ছি...");
  say(a);
}

function handleVoice(text) {
  if (transcript) transcript.textContent = text;
  answer(text);
}

// Android APK Native Voice callback
window.rimbuNativeVoice = function(text) {
  handleVoice(text);
};

async function startVoice() {
  if (listening) return;

  // Native Android APK
  if (window.RimbuNative?.listen) {
    listening = true;
    status("শুনছি... এখন কথা বলো");
    window.RimbuNative.listen();
    return;
  }

  // Browser support check
  const SR =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!navigator.mediaDevices?.getUserMedia) {
    status("Browser microphone API পাওয়া যায়নি");
    if (reply) reply.textContent =
      "HTTPS Chrome-এ ওয়েবসাইটটি খুলে আবার চেষ্টা করো।";
    return;
  }

  if (!SR) {
    status("Speech Recognition পাওয়া যায়নি");
    if (reply) reply.textContent =
      "Chrome এবং Google Speech Services আপডেট করে চেষ্টা করো।";
    return;
  }

  try {
    status("Microphone permission নিচ্ছি...");

    // Request actual phone microphone permission
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: false
    });

    // Release test stream before speech recognition starts
    stream.getTracks().forEach(track => track.stop());

    recognition = new SR();
    recognition.lang = "bn-BD";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    listening = true;
    status("শুনছি... এখন কথা বলো");

    recognition.onresult = function(event) {
      let finalText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalText += event.results[i][0].transcript;
        }
      }

      if (finalText.trim()) {
        handleVoice(finalText.trim());
      }
    };

    recognition.onerror = function(event) {
      listening = false;

      const errors = {
        "not-allowed": "Microphone permission Allow করো।",
        "service-not-allowed": "Speech service চালু নেই।",
        "audio-capture": "ফোনের Microphone পাওয়া যাচ্ছে না।",
        "network": "ইন্টারনেট বা Speech service পরীক্ষা করো।",
        "no-speech": "কোনো কথা শোনা যায়নি। আবার বলো।",
        "aborted": "Voice বন্ধ হয়েছে। আবার চেষ্টা করো।"
      };

      status("Voice Error: " + event.error);

      if (reply) {
        reply.textContent =
          errors[event.error] || "আবার চেষ্টা করো।";
      }
    };

    recognition.onend = function() {
      listening = false;
      if (statusEl && statusEl.textContent.startsWith("শুনছি")) {
        status("আমি প্রস্তুত। আবার কথা বলো।");
      }
    };

    recognition.start();

  } catch (error) {
    listening = false;

    const messages = {
      "NotAllowedError": "Microphone permission Allow করো।",
      "NotFoundError": "ফোনের Microphone পাওয়া যাচ্ছে না।",
      "NotReadableError": "অন্য কোনো অ্যাপ Microphone ব্যবহার করছে।",
      "SecurityError": "HTTPS ওয়েবসাইট ব্যবহার করো।"
    };

    status("Microphone Error");

    if (reply) {
      reply.textContent =
        messages[error.name] || error.message;
    }
  }
}

if (listenBtn) {
  listenBtn.addEventListener("click", startVoice);
}

if (speakBtn) {
  speakBtn.addEventListener("click", () => say(lastReply));
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.log(error));
  }
}

document.getElementById('listen').addEventListener('click',()=>{
  alert('RIMBU MIC BUTTON WORKING!');
});
