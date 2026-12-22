# RIMBU AI — Android Starter Project

এটি RIMBU AI-এর প্রথম Native Android starter project।

## বর্তমানে যা কাজ করে
- Premium dark purple/cyan Compose UI
- বাংলা speech recognition intent (ডিভাইসের speech service নির্ভর)
- Android Text-to-Speech দিয়ে উত্তর
- Chrome ও YouTube খোলার shortcut
- সময় ও কিছু সাধারণ কমান্ডের local response

## গুরুত্বপূর্ণ সীমাবদ্ধতা
এটি এখনো সম্পূর্ণ online AI নয়। অনলাইন Gemini/Gemini Live API সংযোগের জন্য API key, billing/usage eligibility যাচাই, নিরাপদ backend এবং streaming audio integration যোগ করতে হবে। **API key APK-তে hardcode করবেন না।** এই starter-এ কোনো API key নেই।

## APK বানানোর জন্য
1. Android Studio-তে এই ফোল্ডারটি খুলুন।
2. Gradle sync সম্পন্ন করুন.
3. Android SDK 35 ও JDK 17 ইনস্টল রাখুন।
4. Build > Build Bundle(s) / APK(s) > Build APK(s)।
5. APK পাবেন `app/build/outputs/apk/debug/app-debug.apk`-এ।

## ফোনে শুধু Termux থাকলে
এই প্রজেক্টটি Android Studio/Gradle build environment-এর জন্য। Termux-এ APK build করা জটিল এবং এই ZIP-এ prebuilt APK নেই।

## পরবর্তী ধাপ
- Gemini API-র জন্য backend proxy
- streaming speech-to-text / text-to-speech
- conversation history
- permission-aware foreground service এবং notification
- wake word (ব্যাটারি ও Android restrictions বিবেচনায়)


## PC ছাড়া GitHub Cloud Build (ফোন থেকে)
1. GitHub-এ একটি নতুন repository তৈরি করুন।
2. ZIP extract করে সব project files (hidden `.github` folder-সহ) repository-তে upload করুন।
3. GitHub repository-র Actions tab খুলুন।
4. `Build RIMBU AI APK` workflow নির্বাচন করে `Run workflow` চাপুন।
5. Build শেষ হলে workflow run-এর Artifacts থেকে `RIMBU-AI-debug-APK` ZIP download করুন।
6. ZIP extract করে `app-debug.apk` ফোনে install করুন।
