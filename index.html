
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ZUNQERIVA AI</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#0b1020;color:#fff;font-family:Arial,sans-serif}
header{padding:22px 18px;border-bottom:1px solid #27304b}
.logo{font-size:25px;font-weight:bold;color:#a78bfa}
.logo span{color:#fff}
main{max-width:650px;margin:auto;padding:25px 18px}
.tag{color:#a78bfa;font-size:13px}
h1{font-size:34px;line-height:1.2}
p{color:#aab3c8;line-height:1.6}
.card{background:#151d32;border:1px solid #293653;border-radius:16px;padding:18px;margin:18px 0}
label{display:block;margin:15px 0 8px;color:#cbd5e1}
select,textarea{width:100%;padding:14px;border-radius:10px;background:#0d1426;color:white;border:1px solid #34415f;font-size:15px}
textarea{height:125px;resize:vertical}
button{width:100%;padding:15px;background:#8b5cf6;color:white;border:0;border-radius:10px;font-size:16px;font-weight:bold;margin-top:18px}
button:active{opacity:.8}
#result{white-space:pre-wrap;unicode-bidi:plaintext;overflow-wrap:anywhere;color:#e5e7eb;line-height:1.6}
.langs{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.langs button{width:auto;margin:0;padding:8px 12px;font-size:14px;background:#151d32;border:1px solid #34415f}
.langs button.on{background:#8b5cf6}
footer{text-align:center;color:#77839c;padding:25px;font-size:12px}
</style>
</head>
<body>
<header>
<div class="logo">ZUNQERIVA <span>AI</span></div>
<div class="langs">
<button data-l="en">English</button>
<button data-l="ary">الدارجة</button>
<button data-l="ar">العربية</button>
<button data-l="fr">Français</button>
</div>
</header>
<main>
<div class="tag" data-t="tag">YOUR PERSONAL AI CREATIVE STUDIO</div>
<h1 data-t="title">Turn your ideas into something amazing.</h1>
<p data-t="intro">Create content, develop ideas and prepare your next project with ZUNQERIVA AI.</p>

<div class="card">
<h2 data-t="assistant">Creative Assistant</h2>
<label for="tool" data-t="toolLabel">Choose your tool</label>
<select id="tool">
<option value="ask" data-t="ask">Ask me</option>
<option value="social" data-t="social">Social Media Content</option>
<option value="video" data-t="video">Video Script</option>
<option value="product" data-t="product">Product Description</option>
<option value="business" data-t="business">Business Ideas</option>
<option value="translation" data-t="translation">Translation</option>
</select>

<label for="prompt" data-t="ideaLabel">Describe your idea</label>
<textarea id="prompt" placeholder="Write your idea here..."></textarea>

<button id="mic" type="button" onclick="listen()"></button>
<button onclick="generate()" data-t="create">Create My Content ✨</button>
</div>

<div class="card">
<h2 data-t="yourResult">Your Result</h2>
<p id="result" dir="auto">Your generated content will appear here.</p>
<button type="button" onclick="speak()" data-t="speak">🔊 Listen</button>
<button onclick="copyResult()" data-t="copy">Copy Result</button>
</div>
</main>
<footer data-t="footer">© 2026 ZUNQERIVA AI — Create Without Limits</footer>

<script>
const K=['tag','title','intro','assistant','toolLabel','social','video','product','business','translation','ideaLabel','placeholder','create','yourResult','empty','copy','footer','needIdea','tool','idea','preview','copied','manual','loading','fail','mic','listening','speak','micFail','voiceFail','ask'];
const T={
ary:['ستوديو الإبداع الخاص بيك بالذكاء الاصطناعي','حوّل الأفكار ديالك لشي حاجة زوينة.','صاوب المحتوى، طوّر الأفكار ووجّد المشروع الجاي مع ZUNQERIVA AI.','المساعد الإبداعي','ختار الأداة','محتوى السوشيال ميديا','سيناريو ديال فيديو','وصف ديال منتوج','أفكار ديال المشاريع','الترجمة','وصف الفكرة ديالك','كتب الفكرة ديالك هنا...','صاوب ليا المحتوى ✨','النتيجة ديالك','المحتوى ديالك غيبان هنا.','كوبي النتيجة','© 2026 ZUNQERIVA AI — صاوب بلا حدود','كتب الفكرة ديالك هي الأولى.','الأداة','الفكرة','هادي غير نسخة تجريبية. الذكاء الاصطناعي مازال ما مربوطش.','تكوبات!','ختار النص وكوبيه بيدك.','كنصاوب ليك المحتوى...','وقع مشكل. عاود جرب من بعد.','🎤 هضر','🔴 كنسمعك... ضغط باش توقف','🔊 سمع الجواب','الميكرو ما خدامش. سمح للمتصفح يستعمل الميكرو، ولا كتب الفكرة.','الصوت ما متوفرش ف هاد التيليفون.','سولني'],
ar:['استوديو الإبداع الخاص بك بالذكاء الاصطناعي','حوّل أفكارك إلى شيء رائع.','أنشئ المحتوى، طوّر الأفكار وحضّر مشروعك القادم مع ZUNQERIVA AI.','المساعد الإبداعي','اختر الأداة','محتوى مواقع التواصل','سيناريو فيديو','وصف منتج','أفكار مشاريع','الترجمة','صف فكرتك','اكتب فكرتك هنا...','أنشئ المحتوى ✨','النتيجة','سيظهر المحتوى هنا.','نسخ النتيجة','© 2026 ZUNQERIVA AI — أبدع بلا حدود','اكتب فكرتك أولاً.','الأداة','الفكرة','هذه نسخة تجريبية. الذكاء الاصطناعي غير مربوط بعد.','تم النسخ!','حدد النص وانسخه يدوياً.','جارٍ إنشاء المحتوى...','حدث خطأ. حاول مرة أخرى لاحقاً.','🎤 تحدّث','🔴 أستمع إليك... اضغط للإيقاف','🔊 استمع للجواب','تعذر استخدام الميكروفون. اسمح للمتصفح باستعماله أو اكتب فكرتك.','الصوت غير متوفر على هذا الجهاز.','اسألني'],
en:['YOUR PERSONAL AI CREATIVE STUDIO','Turn your ideas into something amazing.','Create content, develop ideas and prepare your next project with ZUNQERIVA AI.','Creative Assistant','Choose your tool','Social Media Content','Video Script','Product Description','Business Ideas','Translation','Describe your idea','Write your idea here...','Create My Content ✨','Your Result','Your generated content will appear here.','Copy Result','© 2026 ZUNQERIVA AI — Create Without Limits','Please enter your idea first.','Tool','Idea','This is a preview. The AI is not connected yet.','Copied!','Please select and copy the result.','Creating your content...','Something went wrong. Please try again later.','🎤 Speak','🔴 Listening... tap to stop','🔊 Listen','The microphone is not working. Allow microphone access or type your idea.','Voice is not available on this device.','Ask me'],
fr:['VOTRE STUDIO CRÉATIF IA','Transformez vos idées en quelque chose de génial.','Créez du contenu, développez des idées et préparez votre prochain projet avec ZUNQERIVA AI.','Assistant créatif','Choisissez votre outil','Contenu réseaux sociaux','Script vidéo','Description de produit','Idées de business','Traduction','Décrivez votre idée','Écrivez votre idée ici...','Créer mon contenu ✨','Votre résultat','Votre contenu apparaîtra ici.','Copier le résultat','© 2026 ZUNQERIVA AI — Créez sans limites','Écrivez d\'abord votre idée.','Outil','Idée','Ceci est un aperçu. L\'IA n\'est pas encore connectée.','Copié !','Sélectionnez et copiez le texte.','Création en cours...','Un problème est survenu. Réessayez plus tard.','🎤 Parler','🔴 Je vous écoute... touchez pour arrêter','🔊 Écouter','Le micro ne fonctionne pas. Autorisez le micro ou écrivez votre idée.','La voix n\'est pas disponible sur cet appareil.','Posez une question']
};
let lang='en';
const $=id=>document.getElementById(id);
const t=k=>T[lang][K.indexOf(k)];
function setLang(l){
lang=T[l]?l:'en';
const rtl=lang==='ary'||lang==='ar';
document.documentElement.lang=lang==='ary'?'ar-MA':lang;
document.documentElement.dir=rtl?'rtl':'ltr';
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
$('prompt').placeholder=t('placeholder');
document.querySelectorAll('.langs button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
show();
if(rec){rec.onend=null;rec.abort();rec=null;}
if(window.speechSynthesis)window.speechSynthesis.cancel();
micLabel();
}
const API='https://zunqeriva-api.hassmus50.workers.dev';
let state='empty', output='', busy=false;
function show(){$('result').textContent=state==='done'?output:t(state);}
async function generate(){
if(busy)return;
const idea=$('prompt').value.trim();
if(!idea){state='needIdea';show();return;}
busy=true;state='loading';show();
try{
const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tool:$('tool').value,idea,lang})});
const d=await r.json();
if(!r.ok||!d.text)throw new Error();
output=d.text;state='done';
}catch(e){state='fail';}
busy=false;show();
}
const VOICE={en:'en-US',ary:'ar-MA',ar:'ar-SA',fr:'fr-FR'};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null;
function micLabel(){$('mic').textContent=t(rec?'listening':'mic');}
function listen(){
if(rec){rec.stop();return;}
if(!SR){alert(t('micFail'));return;}
const before=$('prompt').value.trim();
const r=new SR();
let heard=false,failed=false;
r.lang=VOICE[lang];r.interimResults=true;
r.onresult=e=>{const said=Array.from(e.results).map(x=>x[0].transcript).join('');$('prompt').value=(before+' '+said).trim();heard=!!said.trim();};
r.onerror=e=>{failed=true;if(e.error!=='aborted'&&e.error!=='no-speech')alert(t('micFail'));};
r.onend=async()=>{rec=null;micLabel();if(heard&&!failed&&!busy){await generate();speak();}};
if(window.speechSynthesis)window.speechSynthesis.cancel();
try{r.start();rec=r;}catch(e){alert(t('micFail'));}
micLabel();
}
function speak(){
const s=window.speechSynthesis;
if(!s){alert(t('voiceFail'));return;}
if(s.speaking){s.cancel();return;}
if(state!=='done')return;
const u=new SpeechSynthesisUtterance(output);
u.lang=VOICE[lang];
const v=s.getVoices().find(x=>x.lang.toLowerCase().startsWith(u.lang.slice(0,2)));
if(v)u.voice=v;
u.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')alert(t('voiceFail'));};
s.speak(u);
}
function copyResult(){
const manual=()=>alert(t('manual'));
if(navigator.clipboard){
navigator.clipboard.writeText($('result').textContent).then(()=>alert(t('copied')),manual);
}else{manual();}
}
document.querySelectorAll('.langs button').forEach(b=>b.onclick=()=>{setLang(b.dataset.l);try{localStorage.setItem('userLang',lang);}catch(e){}});
let saved='en';
try{saved=localStorage.getItem('userLang')||'en';}catch(e){}
setLang(saved);
</script>
</body>
</html>
