// The coach. Every piece of advice in the app comes from here, and every rule has its source in WHY.
// Rankings are Jeff Nippard's, as reported in write-ups of his videos. Where he and the studies differ, the studies win.
// k: [his rank, three cues, a reason, what to swap to]
export const CUE={
incdb:['A',['Bench at 30 to 45 degrees.','Lower for 2 to 3 seconds until you feel a deep stretch in your chest.','Drive up and slightly in. Keep your shoulder blades pinned back.'],'Dumbbells go deeper at the bottom than a bar, so your chest works through more range.'],
incsm:['A',['Set the safety stops just below your chest.','Lower for 2 to 3 seconds until the bar touches your upper chest.','Keep your elbows a little below shoulder height, not flared.'],'The fixed path makes it safer to push close to failure on your own.'],
preach:['S',['Armpits tight against the pad.','Lower all the way until your arms are nearly straight.','Do not lift your elbows off the pad to finish a rep.'],'It is hardest near the bottom, where your biceps are stretched.'],
fly:['A',['Move the seat or arms back so you start in a deep stretch.','Slight bend in your elbows that never changes.','Squeeze in, then take 2 to 3 seconds going back out.'],'It works your chest without your triceps giving out first.'],
ropeham:['A',['Elbows still, by your sides.','Thumbs up the whole way.','Let your arms go nearly straight at the bottom of each rep.'],'Thumbs up brings in the muscle under your biceps and your forearms.'],
dbham:['A',['Elbows still, by your sides.','Thumbs up the whole way, no swinging.','Lower for 2 to 3 seconds.'],'Thumbs up brings in the muscle under your biceps and your forearms.'],
wrist:['',['Forearms resting on the bench or your legs.','Let your wrists drop all the way back.','Curl up slowly. Higher reps suit this one.'],'Your forearms also work on every row, pulldown and hammer curl.'],
pulldown:['S',['Full stretch at the top, let your shoulders rise.','Pull your elbows straight down to your sides.','Lean back a little and stay there. No rocking.'],'The pull stays even the whole way, which is why Nippard puts it above pull-ups.'],
pullup:['A',['Hang all the way down on every rep.','Pull your elbows down to your ribs.','Use enough help to get 6 clean reps.'],'Less help over time is the same as adding weight.'],
ropepush:['B',['Elbows pinned by your sides.','Straighten your arms fully.','Let the rope come up past 90 degrees before the next rep.'],'Nippard likes the straight bar more, because you can load it heavier and it is steadier.','barpush'],
barpush:['A',['Elbows pinned by your sides.','Straighten your arms fully.','Come up past 90 degrees before the next rep.'],'Steady and easy to load. Do an overhead extension too, for the long part of your triceps.'],
row:['S',['Let your shoulders reach forward for a stretch.','Pull to your stomach and squeeze your shoulder blades.','Chest up. Do not rock back to move the weight.'],'Loaded hard in the stretch and easy to add weight to.'],
ohext:['S',['Start with your hand behind your head and a deep stretch.','Keep your elbow still and pointing up.','Straighten fully, then take 2 to 3 seconds back down.'],'In one 12 week study, overhead work grew the long part of the triceps about 1.5 times as much as arms by the side.'],
tbar:['S',['Chest stays on the pad.','Reach right down at the bottom of each rep.','Drive your elbows back and squeeze for a moment.'],'The pad holds you still, so your back does the work and your lower back does not.'],
onepush:['',['Elbow pinned by your side.','Straighten fully and squeeze.','Match the reps on your weaker arm.'],'Good for evening out your arms.'],
legpress:['A',['Go as deep as you can with your lower back flat on the pad.','Feet flat, knees in line with your toes.','Do not lock your knees hard at the top.'],'Depth matters more than plates. A shallow rep with more weight does less for your legs.'],
legext:['A',['Lean the seat back if it lets you.','Straighten fully and pause for a moment.','Lower for 2 to 3 seconds.'],'It works the part of your quads that a leg press misses.'],
legcurl:['',['Lean forward a little to stretch your hamstrings more.','Curl all the way under.','Take 2 to 3 seconds letting it back up.'],'In one 12 week study, seated curls grew hamstrings 14%, against 9% lying down.'],
press:['A',['Bench almost upright.','Lower until the dumbbells are level with your ears or below.','Press up without arching your lower back.'],'Your front shoulders also work on every chest press, so you need less of this than you think.'],
pressm:['A',['Set the seat so the handles start near your shoulders.','Go as low as is comfortable.','Press up without shrugging.'],'Steady, so you can push close to failure safely.'],
latm:['B',['Push with your elbows, not your hands.','Stop at shoulder height.','Lower slowly and do not let the weight rest.'],'Nippard ranks one arm cable raises higher, but a 2025 trial found cables and dumbbells grew shoulders the same. Use what you like.'],
lateral:['B',['Lean forward a touch, slight bend in your elbows.','Raise out to the side, up to shoulder height.','Lower for 2 to 3 seconds. No swinging.'],'Nippard ranks one arm cable raises higher, but a 2025 trial found cables and dumbbells grew shoulders the same. Use what you like.']};
const GEN={Chest:'Lower until you feel a deep stretch across your chest.',Shoulders:'Move from your elbows and keep your shoulders down.',Lats:'Reach for a full stretch, then pull your elbows down to your sides.','Upper back':'Let your shoulders reach forward, then squeeze your shoulder blades together.',Biceps:'Nearly straighten your arms at the bottom of every rep.',Triceps:'Bend all the way, then straighten fully.',Forearms:'Move only at the wrist, through its full range.',Quads:'Go as deep as you can while staying in control.',Hamstrings:'Look for a strong stretch in the back of your legs on every rep.',Glutes:'Go deep, then push your hips all the way through.',Calves:'Drop your heels right down and pause there. In one study the bottom half of the rep grew calves most.',Core:'Curl or brace slowly. Do not pull with your arms.'};
export const how=(k,x,m)=>CUE[k]||['',[GEN[m]||'Use the full range you can control.','Lower for 2 to 3 seconds.','Stop when your form starts to change.'],''];
/* ---------- how heavy, how many, how long ---------- */
const BIG=new Set(['incdb','incsm','pulldown','pullup','row','tbar','legpress','press','pressm']),SMALL=new Set(Object.keys(CUE).filter(k=>!BIG.has(k)));
export const big=(k,x)=>BIG.has(k)||!SMALL.has(k)&&Object.keys(x[1]).filter(m=>m!='Core'&&m!='Forearms').length>1;
export const range=(k,x)=>k=='legpress'?[8,12]:big(k,x)?[6,10]:[10,15];
export const pause=(k,x,w)=>w?60:big(k,x)?120:90;
// one warm-up set is best heavy and short. More sets climb towards it. [part of the working weight, reps]
export const WARM={1:[[.7,6]],2:[[.5,8],[.75,5]],3:[[.4,8],[.6,6],[.8,4]],4:[[.4,8],[.55,6],[.7,5],[.85,3]]};
/* what to lift today. p = last session's working sets, o = {load(kg), up(kg), down(kg)} */
export function target(k,x,p,o){if(!p?.length)return null;const[lo,hi]=range(k,x),kg=Math.max(...p.map(s=>o.load(s[0]))),top=p.find(s=>o.load(s[0])==kg),n=o.up(top[0]),jump=o.load(n)/(kg||1)-1,need=jump>.13?hi+3:hi;
 if(p.length>1&&p.every(s=>s[1]>=need)){const e=kg*(1+Math.min(top[1],20)/30),r=Math.round(30*(e/(o.load(n)||1)-1));return{a:'up',kg:n,rp:Math.max(lo,Math.min(hi,r||lo)),need}}
 if(p.every(s=>s[1]<lo-1)){const d=o.down(p[0][0]);if(d!=p[0][0])return{a:'down',kg:d,rp:lo,need}}
 return{a:'reps',kg:p[0][0],rp:p[0][1],need}}
/* ---------- weekly sets: a main muscle counts 1, a helper counts half ---------- */
export function sets(list,ex){const o={};for(const[k,n]of list)for(const[m,v]of Object.entries(ex(k)[1]))o[m]=(o[m]||0)+n*(v==2?1:.5);return o}
export const level=n=>n<4?0:n<10?1:n<=20?2:3;
export const LEVEL=['Too few to grow much','Enough to grow','The strong range','More than most people need'];
const MORE={Chest:'Pec fly',Shoulders:'Lateral raise machine',Lats:'Close grip lat pulldown','Upper back':'Seated cable row',Biceps:'Preacher curl',Triceps:'Single arm overhead extension',Forearms:'Cable wrist curl',Quads:'Leg extension',Hamstrings:'Seated leg curl',Glutes:'Leg press',Calves:'Standing Calf Raises'};
const f=n=>String(Math.round(n*100)/100),list=l=>l.length<2?l[0]:l.slice(0,-1).join(', ')+' and '+l.at(-1);
/* ---------- what to change next, most useful first ----------
 c: {plan:{muscle:sets}, muscles, lifts:[{k,n,h:[{d,best,sets}],u,off}], gaps:[secs on big lifts], bw:[{d,kg}], goal:{c,p,a}, food:[{c,p}] for full days logged, now} */
export function advise(c){const o=[],D=864e5;
 const falls=c.lifts.filter(l=>l.h.length>2&&c.now-l.h.at(-1).d<14*D&&(([a,b,x])=>b.best<a.best*.98&&x.best<b.best*.995)(l.h.slice(-3)));
 if(falls.length>2)o.push(['Take an easier week',`${list(falls.slice(0,3).map(l=>l.n))} have dropped two times in a row. Keep the weights, do half the sets and stop well short of failure for a week. Then go again.`]);
 const stuck=c.lifts.filter(l=>l.h.length>3&&!falls.includes(l)&&c.now-l.h.at(-1).d<14*D&&Math.max(...l.h.slice(-3).map(x=>x.best))<=Math.max(...l.h.slice(0,-3).map(x=>x.best))+1e-6);
 for(const l of stuck.slice(0,falls.length>2?0:1))o.push([`${l.n} is stuck`,`No new best in 3 sessions. First check you are sleeping, eating and resting enough between sets. Then drop to ${f(l.off)} ${l.u} and build back up with cleaner reps. If that fails, swap it for something close.`]);
 const low=c.muscles.filter(m=>c.any&&(c.plan[m]||0)<4).sort((a,b)=>(c.plan[a]||0)-(c.plan[b]||0));
 if(low.length)o.push([`${list(low.slice(0,3))} ${low.length>1?'need':low[0].endsWith('s')?'need':'needs'} more`,`Your week has ${list(low.slice(0,3).map(m=>`${f(c.plan[m]||0)} sets for ${m.toLowerCase()}`))}. Aim for at least 4. Easy fix: add 2 sets of ${MORE[low[0]].toLowerCase()} on two days.`]);
 const hi=c.muscles.filter(m=>(c.plan[m]||0)>20);if(hi.length)o.push([`A lot of sets for ${list(hi).toLowerCase()}`,'Over 20 sets a week adds very little for most people and is harder to recover from. Cut a few and push the rest harder.']);
 if(c.gaps.length>3){const g=[...c.gaps].sort((a,b)=>a-b)[c.gaps.length>>1];if(g<75)o.push(['Rest longer on the big lifts',`You left about ${Math.round(g/5)*5} seconds between sets. Two minutes keeps your reps up on the next set.`])}
 const w=c.bw.at(-1),wk=c.food;if(!w)o.push(['Add your body weight','Then I can work out your protein and see if you are gaining at a good speed. It is under Progress, Body.']);
 else{const p=wk.length>2?wk.reduce((a,x)=>a+x.p,0)/wk.length:null;if(p!=null&&p<w.kg*1.6-5)o.push(['Eat more protein',`You are averaging ${Math.round(p)} g on the days you log. Aim for at least ${Math.round(w.kg*1.6/5)*5} g, spread over 3 or more meals.`]);
  const old=c.bw.filter(x=>w.d-x.d>=13*D&&w.d-x.d<=45*D).at(-1);if(old&&c.now-w.d<14*D){const r=(w.kg-old.kg)/old.kg*100/((w.d-old.d)/D/7);
   if(c.goal.a==36&&r<.1)o.push(['Eat a little more',`Your weight has barely moved in ${Math.round((w.d-old.d)/D)} days. Add 200 calories a day.`]);if(c.goal.a==36&&r>.6)o.push(['You are gaining fast',`About ${f(r)}% a week. Past 0.5% the extra is mostly fat, so take off 200 calories a day.`]);if(c.goal.a==29&&r<-1)o.push(['You are losing fast',`About ${f(-r)}% a week. Slow down to keep your muscle. Add 200 calories a day.`])}}
 return o}
/* ---------- supplements ---------- */
const SUP=[[/creatin/i,'3 to 5 g every day, at any time. The best proven one for strength and size. Under 18, check with a parent and doctor first.'],[/magnes/i,'Useful if your food is low in it. In active people who get enough, it has not added strength. Stay under 350 mg a day from tablets.'],[/zinc|zma/i,'Only helps if you are low in it. Too much for months lowers your copper. Most in a day, food included: 40 mg, or 35 mg if you are 14 to 18.'],[/protein|whey|casein/i,'Just food in a shake. Use it to reach your daily protein, not on top of it.'],[/caffeine|pre.?work/i,'Can help on a hard day. Skip it within 8 hours of bed, because sleep is worth more.'],[/bcaa|eaa|amino/i,'You do not need these if you eat enough protein.'],[/vitamin d|fish oil|omega/i,'Fine for general health. Not a muscle builder.']];
export const supp=n=>SUP.find(x=>x[0].test(n))?.[1]||'';
/* ---------- the reasons, with sources ---------- */
const PM='https://pubmed.ncbi.nlm.nih.gov/';
export const WHY=[
['Push close to failure','Muscle grows more the closer a set gets to failure. Strength does not need it. Stopping 1 or 2 reps short grew about the same as going all the way in a trial of trained lifters, so save all out sets for machines and small lifts. Nippard says the same: hold a little back early, then go all out on the last set.',[['Robinson 2024',PM+'38970765/'],['Refalo 2024',PM+'38393985/'],['Nippard','https://generationiron.com/jeff-nippard-how-hard-you-should-train/']]],
['Count sets per week','More weekly sets grow more muscle, but each extra one adds less. Around 4 is the least worth doing. Nippard uses about 10 as a guide. A helper muscle counts as half a set, which matched the results best.',[['67 studies, Pelland 2026',PM+'41343037/'],['Iversen 2021',PM+'34125411/'],['Nippard','https://barbend.com/news/jeff-nippard-5-science-backed-tips-for-hypertrophy/']]],
['Add reps, then weight','Stay on a weight until every set reaches the top of its range, then go up one step. Adding reps and adding weight grew muscle about the same over 8 weeks. The open source trackers openGym and FitCoach work this way too.',[['Plotkin 2022',PM+'36199287/'],['openGym','https://github.com/DuarteSantos8/openGym'],['FitCoach','https://github.com/danilogj/fitcoach-pro']]],
['Any rep range can work','From about 5 to 30 reps grows muscle if the set is hard. Heavier is better for strength. The app uses 6 to 10 on big lifts and 10 to 15 on small ones because they are easier to do well.',[['28 studies, Lopez 2021',PM+'33433148/'],['Stronger by Science','https://www.strongerbyscience.com/hypertrophy-range-fact-fiction/']]],
['Rest 90 seconds or more','Resting over 60 seconds is slightly better for growth. Past 90 seconds there was no clear extra. Big lifts get 2 minutes here so your reps hold up.',[['9 studies, Singer 2024',PM+'39205815/']]],
['Warm up heavy and short','One warm-up set for the exercise is usually enough. In a small trial, 5 reps close to your working weight beat longer, lighter warm-ups.',[['Milo Wolf','https://www.strongerbyscience.com/?p=61279'],['Iversen 2021',PM+'34125411/']]],
['Own the stretch','Lower under control and use a full range with a good stretch. Half reps in the stretched part grew as much as full reps, so there is no need to swap. Rep speeds from half a second to 8 seconds all worked.',[['Wolf 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC11829627/'],['Schoenfeld 2015',PM+'25601394/']]],
['Twice a week is plenty','How often you train a muscle matters little if the weekly sets are the same. Split them however suits you.',[['25 studies, Schoenfeld 2019',PM+'30558493/']]],
['Keep your exercises','Some variety helps, but changing them all the time slows you down. Stay with one long enough to beat it.',[['Kassiano 2022',PM+'35438660/']]],
['Easy weeks are for when you need one','In a 9 week trial, a full week off in the middle did not add muscle and cost some strength. The app only suggests an easier week when several lifts are going down.',[['Coleman 2024',PM+'38274324/']]],
['Protein','Gains levelled off at about 1.6 g for each kg you weigh. The app aims for 1.8 to be safe. Spread it over 3 to 6 meals.',[['49 studies, Morton 2018',PM+'28698222/'],['Iraki 2019',PM+'31247944/']]],
['Gain slowly','Aim for 0.25 to 0.5% of your weight a week. Gaining faster mostly added fat.',[['Iraki 2019',PM+'31247944/'],['Helms 2023',PM+'37914977/']]],
['Sleep','One night with no sleep cut muscle building by 18% the next day.',[['Lamon 2021',PM+'33400856/']]],
['Supplements','Creatine has the most proof. Zinc and magnesium together did not beat a dummy pill in trained lifters over 8 weeks, so they are only worth it if your food is short on them.',[['Creatine review',PM+'28615996/'],['Zinc and magnesium trial',PM+'18500945/'],['Magnesium, 14 trials',PM+'29637897/'],['Safe limits','https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/zinc']]]];
