const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const sections=$$('section');
$('#links').innerHTML=sections.map(s=>`<a href="#${s.id}">${s.dataset.n}</a>`).join('');

// Experience
$('#path').innerHTML=[
['Jul – Aug 2025','Mobile App Development Intern','Runshaw Technologies Pvt. Ltd.','Worked on real-world Android applications with Flutter and Dart, building mobile UI and app logic.'],
['Aug – Nov 2026','Trainee Software Intern','Ethnotech Academic Solutions','Built the FastAPI backend for Aura, a student wellness platform: REST APIs, SQLite, HuggingFace sentiment and emotion models, and an emergency-detection override.'],
['Completed','Java Full Stack Intern','QSpiders','Full stack development with Java.']
].map(([d,r,c,t],i)=>`<li data-l="${i+1}"><em>${d}</em><h4>${r}, ${c}</h4><p>${t}</p></li>`).join('');

// Skills
$('#skillbox').innerHTML=Object.entries({
'Languages':'Python, SQL, Java, C, Dart',
'AI and machine learning':'Machine Learning, NLP, Computer Vision, Generative AI, LLMs, RAG, Agentic AI, Prompt Engineering, MCP, Knowledge Graphs',
'Backend and libraries':'FastAPI, REST API Design, API Integration, Pandas, NumPy, OpenCV, NetworkX, Debugging',
'Web and mobile':'HTML, CSS, JavaScript, React, Flutter',
'Tools and platforms':'Git, GitHub, AWS EC2, Jira, Vercel, Render, VS Code, Jupyter',
'Core strengths':'Problem Solving, Analytical Thinking, Team Collaboration, Adaptability'
}).map(([k,v])=>`<article class="card"><h4>${k}</h4>${v.split(', ').map(x=>`<span class="chip">${x}</span>`).join('')}</article>`).join('');

// Projects: [name, type, description, repo]
const P=[
['Pothole Detection Robot','AI','Team lead. ESP32 robot with YOLOv11 and OpenCV for live pothole detection, size estimation, GPS tracking and alerts.','Hybrid-Mobile-Robot-Based-Pothole-Detection-and-Analysis-System'],
['Asset Tracking Agent','Agents','FastAPI app where an LLM with 17 tools manages enterprise assets through plain-language queries.','Asset-Tracking-Agent'],
['Aura: Mental Health Guardian','AI','Privacy-focused wellness platform with AI chat, structured journaling and guided calm.','Aura-The-MentalHealth-Guardian'],
['SerenityAI','AI','Student mental health companion with mood detection, crisis alerts and gamified wellness.','SerenityAI-Mental-Health-Companion'],
['Human Intent and Trajectory Prediction','AI','Social Transformer that predicts several likely paths for safer autonomous driving.','AI-system-for-human-intent-and-trajectory-prediction-for-autonomous-safety'],
['ChronoGraph AI','Agents','Hackathon build that reconstructs how software features evolved from dated project documents.','H4H-Team-ALPHA'],
['Prescription AI','AI','Explains medicines in a prescription in multiple languages.','Prescription-AI'],
['SheGuard AI','AI','Chatbot for women’s safety and wellness guidance.','Women-Safety-Wellness-Chatbot---SheGuard-AI'],
['NailAR Pro','Web','Virtual nail try-on in the browser using real-time hand tracking.','Nailtryon'],
['Reflection Agent','Agents','Guided end-of-day reflection driven by a deterministic decision tree.','Reflection-agent-project'],
['Sentiment Analysis of Reviews','ML','SVM model that classifies customer reviews.','sentiment-analysis-of-customer-reviews'],
['Anomaly Detection with ARIMA','ML','Flags unusual financial transactions using ARIMA and SARIMAX.','Anamoly-detection-using-ARIMA'],
['Workout Tracker','Web','Android app for logging daily workouts.','Workout-Tracker-App'],
['Todo Timer','Web','Study productivity app for tasks and focus sessions.','todo-timer'],
['Theft Alert System','IoT','ESP8266 and Blynk theft detection with real-time alerts.','']];
const ART=['M0 80L110 20M300 80L190 20M150 25v12M150 50v14M120 68a30 9 0 1060 0a30 9 0 10-60 0',
'M60 25h50v50H60zM190 25h50v50h-50zM110 50h80M75 50l8 8 14-18M205 40h20M205 55h20',
'M150 80C90 50 105 10 150 35C195 10 210 50 150 80M40 50h50l10-20 10 40 8-20h20',
'M80 20h100v45h-55l-22 18V65H80zM190 40h40v35h-10v12l-14-12h-16M105 42h5M128 42h5M151 42h5',
'M40 80C100 80 120 20 260 15M40 80C110 75 160 55 260 50M40 80C120 85 180 85 260 82',
'M30 50h240M70 50a9 9 0 10.1 0M150 50a9 9 0 10.1 0M230 50a9 9 0 10.1 0M70 45V20h50M150 55v28h50',
'M115 30l40 40a14 14 0 0020-20l-40-40a14 14 0 00-20 20M135 50l20-20M210 30v30M195 45h30',
'M150 12l45 15v25q-8 28-45 40q-37-12-45-40V27zM132 50l12 13 25-27',
'M105 90V45q0-30 20-30t20 30v45M165 90V40q0-30 20-30t20 30v50M113 40q12-20 24 0',
'M150 12v22M150 34L90 60M150 34l60 26M90 60l-30 25M90 60l30 25M210 60l-30 25M210 60l30 25',
'M110 45a32 32 0 1064 0a32 32 0 10-64 0M128 55q14 12 28 0M130 36h2M152 36h2M200 30l8 16 18 2-13 12 4 18',
'M20 65l30-8 30 10 30-12 30 8 25-45 22 60 20-22 30 6 40-8',
'M90 50h120M90 28v44M75 36v28M210 28v44M225 36v28',
'M115 50a35 35 0 1070 0a35 35 0 10-70 0M150 28v22l16 12M135 6h30',
'M150 75v5M125 58q25-24 50 0M108 40q42-40 84 0M145 75h10'];
function show(f){
$('#proj').innerHTML=P.filter(p=>f=='All'||p[1]==f).map(([n,t,d,r])=>`<article class="card"><svg class="art" viewBox="0 0 300 100" aria-hidden="true"><path d="${ART[P.findIndex(p=>p[0]==n)]}"/></svg><em>${t}</em><h4>${n}</h4><p>${d}</p>${r?`<a class="btn alt" target="_blank" rel="noopener" href="https://github.com/Bhoomikasj-20/${r}">View on GitHub</a>`:''}</article>`).join('');
$$('#filters button').forEach(b=>b.classList.toggle('on',b.textContent==f));}
$('#filters').innerHTML=['All','AI','Agents','ML','Web','IoT'].map(f=>`<button class="chip">${f}</button>`).join('');
$('#filters').onclick=e=>{if(e.target.matches('button'))show(e.target.textContent)};show('All');

// Certificates and achievements
const cards=list=>list.map(([i,n,d])=>`<article class="card"><span style="font-size:32px">${i}</span><h4>${n}</h4><p>${d}</p></article>`).join('');
$('#certs').innerHTML=cards([
['🤖','Agentic AI and AI Agents: A Primer for Leaders','Vanderbilt University, Coursera, 2026'],
['📊','Data Science Fundamentals with Python and SQL','IBM, 2025'],
['💻','Software Engineering Job Simulation','JPMorgan Chase, Forage, 2026'],
['☁️','Microsoft Azure Cloud Services','Certificate'],
['🔐','Google Network Security','Certificate'],
['✈️','Data Science Job Simulation','British Airways'],
['📡','Theft Alert Notification System','Aitronix']]);
$('#wins').innerHTML=cards([
['🏆','1st place, Hack 4 Hire 2026','Built a working solution for a corporate problem statement by Abstrabit Technologies'],
['🚀','Semi-finalist, TiE U 2025','Presented a startup proposal'],
['📚','Published author','Agentic AI-Based Asset Tracking, IJCRT, January 2026']]);

// Reveal sections and highlight the current one in the sidebar
function spy(){
let cur=sections[0];
sections.forEach(s=>{const t=s.getBoundingClientRect().top;if(t<innerHeight*.85)s.classList.add('seen');if(t<innerHeight*.5)cur=s});
if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=sections.at(-1);
$$('#links a').forEach(a=>a.classList.toggle('on',a.hash=='#'+cur.id));}
addEventListener('scroll',spy,{passive:true});addEventListener('resize',spy);spy();

$('#msg').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
location.href=`mailto:bhoomikasj2005@gmail.com?subject=${encodeURIComponent('Portfolio message from '+f.get('name'))}&body=${encodeURIComponent(f.get('text'))}`};

// 3D tilt on the front page photo
const home=$('#home'),photo=$('.photo');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
home.onpointermove=e=>{const r=photo.getBoundingClientRect(),m=v=>Math.max(-14,Math.min(14,v));
photo.style.setProperty('--ry',m((e.clientX-r.left-r.width/2)/25)+'deg');
photo.style.setProperty('--rx',m(-(e.clientY-r.top-r.height/2)/30)+'deg')};
home.onpointerleave=()=>photo.removeAttribute('style')}
