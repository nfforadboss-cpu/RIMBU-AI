const statusEl=document.getElementById('status'), transcript=document.getElementById('transcript'), reply=document.getElementById('reply');
let lastReply='হ্যালো! আমি রিম্বু AI। কীভাবে সাহায্য করতে পারি?';
function say(text){lastReply=text;if(!('speechSynthesis'in window))return; speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='bn-BD';speechSynthesis.speak(u)}
function answer(text){const q=text.toLowerCase();let a;
 if(q.includes('তোমার নাম')) a='আমার নাম RIMBU AI। আমি তোমার ব্যক্তিগত ভয়েস সহকারী।';
 else if(q.includes('হ্যালো')||q.includes('hello')) a='হ্যালো! কীভাবে সাহায্য করতে পারি?';
 else if(q.includes('সময়')||q.includes('time')) a='এখন সময় '+new Date().toLocaleTimeString('bn-BD',{hour:'numeric',minute:'2-digit'});
 else if(q.includes('তারিখ')) a='আজ '+new Date().toLocaleDateString('bn-BD');
 else if(q.includes('youtube')){a='YouTube খুলছি।';window.open('https://youtube.com','_blank')}
 else if(q.includes('chrome')){a='Chrome-এ ওয়েব ব্রাউজ করতে পারো।'}
 else a='তোমার কথা পেয়েছি: '+text+'। পূর্ণ অনলাইন AI উত্তর চালু করতে নিরাপদ AI API backend সংযোগ করতে হবে।';
 reply.textContent=a;say(a);statusEl.textContent='উত্তর দিচ্ছি...';
}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
document.getElementById('listen').addEventListener('click',()=>{
 if(!SR){statusEl.textContent='এই ব্রাউজারে Speech Recognition নেই';reply.textContent='Chrome ব্যবহার করো এবং মাইক্রোফোন অনুমতি দাও।';return}
 const r=new SR();r.lang='bn-BD';r.interimResults=false;r.maxAlternatives=1;
 statusEl.textContent='শুনছি...';r.onresult=e=>{const t=e.results[0][0].transcript;transcript.textContent=t;answer(t)};
 r.onerror=e=>{statusEl.textContent='আবার চেষ্টা করো';reply.textContent='মাইক্রোফোন অনুমতি ও ইন্টারনেট সংযোগ পরীক্ষা করো।'};
 r.onend=()=>{if(statusEl.textContent==='শুনছি...')statusEl.textContent='আমি শুনছি, বলো...'};
 try{r.start()}catch(e){statusEl.textContent='মাইক্রোফোন চালু করা যায়নি'}
});
document.getElementById('speak').addEventListener('click',()=>say(lastReply));
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
