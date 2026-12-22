# RIMBU AI PWA
ফোনে installable voice-first PWA starter.

## GitHub Pages
Repository Settings → Pages → Build and deployment → Source: GitHub Actions. তারপর Actions tab-এ Deploy RIMBU AI PWA workflow run করো (push করলেও চলবে)।

## সীমাবদ্ধতা
এই সংস্করণে ব্রাউজারের speech recognition ও speech synthesis এবং কয়েকটি স্থানীয় কমান্ড আছে। পূর্ণ অনলাইন AI কথোপকথন এখনো সংযুক্ত নয়। Gemini/OpenAI API key সরাসরি browser code বা public repository-তে রাখা যাবে না; নিরাপদ server-side backend লাগবে। SpeechRecognition browser support ভিন্ন হতে পারে; Chrome-এ microphone permission দাও।
