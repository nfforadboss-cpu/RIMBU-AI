# RIMBU AI Android project

এটি GitHub Actions দিয়ে Android debug APK build করার starter project।

## Build
সব ফাইল repository root-এ রাখুন। `.github/workflows/build-apk.yml`-সহ commit/push করুন। GitHub → Actions → Build RIMBU AI APK সফল হলে run-এর Artifacts থেকে `RIMBU-AI-debug-APK` ডাউনলোড করুন; ZIP extract করে APK install করুন।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- এই APK আপনার প্রকাশিত RIMBU AI PWA-কে WebView-তে খোলে।
- Native Android speech recognition এবং text-to-speech bridge যুক্ত আছে।
- YouTube/Chrome খোলার native bridge আছে; ওয়েব UI থেকে তা কল করার জন্য app.js-এ integration দরকার।
- পূর্ণ online conversational AI এখনো সংযুক্ত নয়। নিরাপদ server-side AI backend/API endpoint লাগবে; secret API key কখনো public GitHub repository বা APK-তে রাখবেন না।
- Debug APK Play Store release-এর জন্য signed release build নয়।
