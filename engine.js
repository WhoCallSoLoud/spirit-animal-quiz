// Quiz data and scoring. No page code here, so it can be tested on its own.
const AXES=[
 ['s','Company','Solitary','Communal'],['b','Nerve','Wary','Bold'],['p','Method','Improvises','Plans'],
 ['h','Ground','Roams','Stays rooted'],['a','Command','Yields','Takes charge'],['n','Appetite','Keeps to the known','Seeks the new'],
 ['e','Tempo','Patient','Quick'],['c','Care','Self-contained','Looks after others']];
const K=AXES.map(a=>a[0]);
// name, vector in AXES order, behaviour, reading, blind spot
const ANIMALS=[
["Great blue heron",[-0.6,-0.4,0.6,0.2,0.1,-0.7,-0.9,0],"It hunts by standing almost motionless in shallow water, then striking in an instant.","Your patience is a method. You wait, watch, and move once.","From the outside, waiting for the right moment looks just like not deciding."],
["Leopard",[-0.9,0.5,0.7,0.3,0.4,0.2,-0.2,-0.3],"It hunts alone, and can haul a kill heavier than itself up into a tree.","You prepare quietly, act decisively, and see no reason to explain the plan.","People find out what you were planning only after you have done it."],
["Snowy owl",[-0.7,0.4,0.2,-0.8,0.3,-0.1,-0.6,0.2],"A nomad of the Arctic, it goes where the food is and may nest in a different place from one year to the next.","You are calm, independent and unattached to places. You do not need company to feel at home.","You may leave a place just before it would have started to know you."],
["Red fox",[-0.5,-0.2,0.4,0.4,-0.3,0.6,0.6,0.2],"A solo hunter that listens for mice under snow, pounces from above, and buries what it cannot eat.","You are quick, private and adaptable, and you would rather go around an obstacle than through it.","You can be so deft at sidestepping conflict that nobody knows there was one."],
["Raven",[0.3,0.2,0.8,0.2,0.1,0.9,0.3,-0.2],"Ravens hide food, and guard their caches more carefully when they know another bird may be watching.","You pair curiosity with strategy: you explore widely, then remember exactly where you put things.","You sometimes plan around motives other people do not have."],
["Wolverine",[-0.8,1,-0.1,-0.6,0.8,0.3,0.4,-0.4],"About the size of a medium dog, it covers enormous distances and will contest a carcass with far larger predators.","You do not check whether you are supposed to be able to do something.","Not every hill needs taking, and you rarely check that either."],
["Cheetah",[0.1,0.1,0.3,-0.4,-0.3,-0.1,1,0.4],"The fastest animal on land, it is built for one short, total effort, and mothers raise their cubs alone.","You work in brilliant bursts and care deeply for a chosen few. You would rather outrun a conflict than win it.","You plan for the sprint and forget to schedule the lying down."],
["Wolf",[0.9,0.4,0.6,0.1,0.5,-0.2,0.2,0.7],"Most wild packs are simply a family: a breeding pair and their offspring, hunting and raising pups together.","You work best inside a small group with clear loyalties, and you hold up your end without being asked.","You can mistake disagreement for disloyalty."],
["Black bear",[-0.6,-0.2,0.1,0.4,0.3,0.3,-0.6,0.5],"Mostly solitary, usually shy of trouble, and a mother keeps her cubs close for well over a year.","You are easygoing until something you protect is involved. You need real rest and take it.","People may not learn where your line is until they have crossed it."],
["Bison",[0.8,0.4,-0.1,-0.3,0.3,-0.8,-0.4,0.5],"Herds travel together, and adults will close ranks around calves when wolves approach.","You are loyal, steady and difficult to push around. Tradition feels to you like strength, not a limit.","Standing firm is your answer even when stepping aside would cost nothing."],
["Monarch butterfly",[0.4,0.4,-0.2,-1,-0.6,0.2,0.3,-0.1],"Some fly thousands of miles to mountain forests they have never seen, following no parent.","You look delicate and travel far. You trust the pull of a place before you can explain it.","You can be halfway to somewhere new before you have finished leaving."],
["Whale shark",[-0.5,0,-0.2,-0.8,-0.8,0,-0.9,-0.1],"The largest fish alive drifts across whole oceans, feeding mostly on some of the smallest creatures in them.","You are gentle, unhurried and at ease in deep water. You have nothing to prove.","You drift past things that needed you to say something."],
["White-tailed deer",[0.3,-1,0.1,0.5,-0.5,-0.1,0.7,0.2],"It knows its home range closely, and flashes its white tail when it bolts from danger.","You read a room before you are fully in it, and your alarm is often right.","Some of the snapping twigs are only twigs."],
["Horse",[0.8,-0.6,-0.4,-0.7,-0.2,0,0.7,0.3],"Horses live by reading one another, and can tell human facial expressions apart too.","You are responsive, energetic and tuned to the people beside you.","You can catch a mood that was never yours and run with it."],
["Bottlenose dolphin",[0.9,0.6,-0.1,-0.5,0.2,0.9,0.7,0.5],"Each develops its own signature whistle, which works rather like a name.","You are social, inventive and quick, and you make new things feel like a game.","You may have six conversations going and be fully in none of them."],
["River otter",[0.6,0.2,-0.9,0.3,-0.3,0.8,0.5,0.3],"Otters slide down snow and mud banks, sometimes climbing back up to do it again.","You learn by playing and pull other people in with you.","The dull final tenth of a project is not your habitat."],
["Sea otter",[0.6,-0.3,0.2,0.7,-0.3,0.4,-0.2,0.8],"Sea otters rest in floating groups, use stones as tools, and mothers carry their pups on their chests.","You make a home out of people. You are warm, resourceful, and better with your hands than you admit.","You hold on tightly, sometimes to what would float well without you."],
["Red panda",[-0.5,-0.7,-0.5,0.7,-0.5,0.2,-0.6,0.1],"It spends much of its life in the trees, mostly alone, and wraps its thick tail around itself against the cold.","You are gentle, private and serious about comfort. You have made a craft of the quiet life.","The branch is lovely, but some of what you want is on the ground."],
["Hummingbird",[-0.6,0.5,-0.3,0.5,0.6,0.5,1,-0.7],"It defends its flowers against birds many times its size, and some cross the Gulf of Mexico alone.","You run hot: intense, fast, and much fiercer than your first impression.","You burn fuel at a rate that no calendar can support."],
["Lion",[0.8,0.7,-0.2,0.7,0.9,-0.3,-0.5,0.4],"Lions are the most social of the big cats. A pride is built around related lionesses, who often raise their cubs together.","You have presence, and you use it for your own people. You rest without guilt and act without hesitation.","You can assume the room is yours before anyone has offered it."],
["Elephant",[0.8,0.1,0.6,-0.3,0.4,0,-0.7,0.9],"Families follow older matriarchs, whose long memory for places and threats helps the group through hard years.","You lead by remembering. People come to you for steadiness and for what happened last time.","You carry things for others long after they have set them down."],
["Kingfisher",[-0.7,0.5,0.6,0.7,0.3,-0.3,0.8,0.1],"It watches from a favorite perch, then dives in a flash of blue. It fiercely guards its own stretch of water.","You are precise, private and very quick once you decide. You know your ground completely.","You know your own stretch of river so well that you rarely visit another."],
["Seahorse",[-0.1,-0.6,0.2,0.9,-0.6,-0.6,-0.7,0.7],"The father carries the young, and in some species a pair greets each other with a dance every morning.","You are tender, constant and quietly unusual. Small daily rituals are how you love.","You hold your anchor so well that you may not notice the current has turned kind."],
["Humpback whale",[0.2,0.2,0.4,-0.8,-0.1,0.5,-0.7,0.6],"Humpbacks cross whole oceans between feeding and breeding grounds, and males sing long songs that change from year to year.","You are patient, deep and warm. You go a long way in search of something, and come back with something worth hearing.","You can be under for so long that people wonder whether you are coming back up."]
].map(([name,v,fact,read,blind])=>({name,v,fact,read,blind}));
// Calibrated profile: the average score of 2,000 simulated respondents built from each animal's profile above.
const CAL=[[-0.35,-0.26,0.55,0.45,0.05,-0.35,-0.75,0.11],[-0.4,0.39,0.53,0.2,0.37,0.11,-0.28,-0.16],[-0.38,0.35,0.2,-0.53,0.24,0.13,-0.54,0.09],[-0.16,0.02,0.36,0.21,-0.28,0.38,0.29,0.25],[0.19,0.36,0.52,0.04,0.36,0.5,0.29,0.02],[-0.27,0.85,-0.05,-0.63,0.65,0.51,0.33,-0.19],[0.19,0.31,0.21,-0.36,-0.21,0.12,0.56,0.51],[0.54,0.34,0.37,0.14,0.45,-0.07,0.32,0.53],[-0.26,-0.14,0.28,0.33,0.12,0.13,-0.68,0.38],[0.43,0.29,0.06,-0.04,0.28,-0.3,-0.16,0.57],[0.19,0.54,-0.12,-0.71,-0.42,0.47,0.37,0.21],[-0.4,0.1,0.02,-0.46,-0.5,0.16,-0.68,0.11],[0.28,-0.32,0.24,0.45,-0.41,-0.15,0.36,0.49],[0.49,-0.06,-0.11,-0.35,-0.23,0.16,0.44,0.61],[0.41,0.69,-0.11,-0.48,0.34,0.63,0.54,0.33],[0.38,0.38,-0.37,0.05,-0.22,0.59,0.43,0.44],[0.37,-0.18,0.22,0.47,-0.3,0.14,-0.21,0.81],[-0.33,-0.33,-0.07,0.53,-0.44,0.01,-0.65,0.24],[-0.11,0.66,-0.1,0.02,0.56,0.49,0.56,-0.29],[0.36,0.41,0.06,0.43,0.67,-0.18,-0.25,0.34],[0.33,0.04,0.42,-0.05,0.24,0.07,-0.47,0.73],[-0.13,0.4,0.55,0.54,0.43,-0.2,0.38,0],[-0.1,-0.32,0.31,0.72,-0.48,-0.38,-0.64,0.65],[0.01,0.22,0.28,-0.51,-0.07,0.43,-0.54,0.53]];
ANIMALS.forEach((a,i)=>a.q=CAL[i]);
const L=(t,k,d)=>({t,k,d,type:'scale'}), S=(t,...o)=>({t,type:'pick',o:o.map(([x,w])=>({x,w}))});
const ITEMS=[
L('After a good day, I want to tell someone about it before it feels finished.','s',1),
L('I usually have a second plan ready before the first one has failed.','p',1),
S('A museum, three hours, no obligations. How do you do it?',
 ['One room, slowly. I may not see the rest.',{e:-1,n:-.5,s:-.3}],['Whichever room looks strangest, then follow my nose.',{n:1,p:-.7}],
 ['I looked up the floor plan last night.',{p:1,b:-.3}],['Whatever the person I came with wants to see.',{s:.8,a:-.6,c:.5}]),
L('Once I find the version I like, I stop looking at others.','n',-1),
L('If a meeting has no one in charge, it soon has me.','a',1),
S('Which would you rather have?',['Five close people within a mile',{h:.8,s:.6}],['An open ticket to anywhere, for a year',{h:-1,n:.4}]),
L('When something feels off, I back out first and work out why later.','b',-1),
S('The power goes out across the neighborhood at dusk. Your first real move:',
 ['Check on the neighbor who will not ask for help.',{c:1,s:.4}],['Enjoy it. Nobody can reach me.',{s:-1,c:-.4}],
 ['Get the kit. There is, of course, a kit.',{p:.9,h:.5}],['Go out and see how far it goes.',{b:.7,n:.6,h:-.3}]),
L('Waiting for an answer is harder for me than getting a bad one.','e',1),
L("People's problems are mostly theirs to solve, even when I could step in.",'c',-1),
S('Two ways to be wrong. Which bothers you less?',['I moved too soon',{e:1,b:.6}],['I waited too long',{e:-1,b:-.5}]),
L('Changing my space or routine without warning me is a real offense.','h',1),
S('A colleague takes credit for your idea in front of others.',
 ['Correct it on the spot, pleasantly.',{a:.9,b:.7,e:.4}],['Raise it privately afterward.',{a:.3,p:.4,e:-.4,c:.3}],
 ['Say nothing. Remember everything.',{a:-.5,p:.4,s:-.5,b:-.4}],['Let it go. The idea got used.',{a:-.9,c:.3,e:-.3}]),
L('I could go a full weekend without speaking to anyone and count it a success.','s',-1),
L('I regularly lose an evening to a subject I had never heard of that morning.','n',1),
S('Which compliment lands harder?',['"I always know where I stand with you."',{a:.7,b:.5}],['"You made that so easy for everyone."',{c:.8,a:-.5}]),
L('My best work happens when I make it up as I go.','p',-1),
S('You inherit an old house, full of someone else\'s things.',
 ['Restore it properly. This is a ten-year project.',{h:1,p:.6,e:-.5}],['Open every box first. There will be secrets.',{n:.9,e:-.3}],
 ['Fill it with people by the weekend.',{s:1,e:.6,p:-.4}],['Sell it and go somewhere.',{h:-1,e:.5,b:.3}]),
L('I would rather act on most of the information than wait for the rest.','b',1),
L("I'll let a poor decision stand rather than have an open fight about it.",'a',-1),
S('Pick the better evening.',['One long conversation or one long book',{e:-.8,n:-.2,s:-.3}],['Three plans, with transit between them',{e:.8,h:-.4,s:.4}]),
L("I notice who hasn't eaten, hasn't spoken, or hasn't been asked.",'c',1),
S('A group trip has begun to go wrong. You are the one who:',
 ['has already rebooked it.',{a:.8,p:.6,e:.5}],['is keeping everybody fed and calm.',{c:1,a:-.2,e:-.2}],
 ['has found something better around the corner.',{n:.9,p:-.7,b:.3}],['has slipped away for an hour alone.',{s:-1,c:-.5}]),
L('If I could, I would live somewhere different every couple of years.','h',-1),
S('Which is closer to a nightmare?',['A year with no surprises',{n:.9,b:.4}],['A year with no routine',{n:-.8,h:.6}]),
L('I would rather be last and right than first and nearly right.','e',-1),
S('Someone you love is about to make what you think is a mistake.',
 ['Tell them once, clearly, then respect it.',{a:.6,b:.4,c:-.2}],['Ask questions until they see it themselves.',{p:.7,e:-.6,c:.3}],
 ["Say nothing, and be there afterward.",{c:.8,a:-.7}],["It's theirs to make.",{c:-.9,s:-.3}]),
S('Your ideal place in a good team:',['Setting the direction',{a:1,p:.3}],['Owning one piece completely, left alone',{s:-.9,a:-.3}]),
S('You find a path that is not on the map.',
 ['Take it.',{b:1,n:.6,e:.4}],['Note it, and come back prepared.',{p:.8,b:-.4,e:-.5}],
 ['Take it, if someone comes with me.',{s:.9,b:.1}],['I like the path I am on.',{n:-1,h:.6}]),
S('Under real pressure, you tend to:',['go still and narrow your focus',{e:-.6,s:-.5,b:.1}],['speed up and pull people in',{e:.7,s:.7}]),
S('An unclaimed Saturday appears. By noon you have:',
 ['made real progress on something that lasts.',{p:.7,h:.5,n:-.3}],['done very little, on purpose.',{e:-1,p:-.5}],
 ['gone somewhere you have never been.',{h:-.9,n:.7}],['shown up for someone.',{c:.9,s:.5}]),
S('Which regret would sting more?',['I never dared',{b:.9,h:-.4}],['I was careless with what I had',{b:-.8,h:.5,c:.3}])
];
// Asked only when the leading animals are close; one per axis.
const T=(k,t,lo,hi)=>({...S(t,[lo,{[k]:-1}],[hi,{[k]:1}]),k,tie:1});
const TIES=[
T('s','Good news arrives at midnight.','I keep it to myself until morning, happily.','I am already texting.'),
T('b','The ice looks solid.','I go around.','I test it with a foot, then cross.'),
T('p','A recipe, first attempt:','I read it as a suggestion.','I read it twice, then lay everything out.'),
T('h','Ten years from now, the better picture is:','a place I cannot yet name.','the same front door, and better trees.'),
T('a','Two people both reach for the wheel, and one is you.','I let go.','I drive.'),
T('n','At a restaurant I love:','I order what I always order.','I order what I have never tried.'),
T('e','The line is long, but the thing is worth it.','I wait. Waiting is fine.','I find another way in, or I leave.'),
T('c','A stranger is struggling with a map.','I assume they will ask if they want help.','I am already walking over.')];
const SCALE=[-1,-.5,0,.5,1];
// Turn one answered item into [loads, maximum loads]
function loads(it,ans){
 if(it.type==='scale')return[{[it.k]:it.d*SCALE[ans]},{[it.k]:1}];
 const m={};for(const o of it.o)for(const k in o.w)m[k]=Math.max(m[k]||0,Math.abs(o.w[k]));
 return[it.o[ans].w,m];}
function trait(rows){const s=K.map(()=>0),m=K.map(()=>0);
 for(const[w,x]of rows)K.forEach((k,i)=>{s[i]+=w[k]||0;m[i]+=x[k]||0});
 return s.map((v,i)=>m[i]?v/m[i]:0);}
const cos=(a,b)=>{let d=0,x=0,y=0;a.forEach((v,i)=>{d+=v*b[i];x+=v*v;y+=b[i]*b[i]});return x&&y?d/Math.sqrt(x*y):0};
const rank=v=>ANIMALS.map((a,i)=>({i,name:a.name,fit:cos(v,a.q)})).sort((x,y)=>y.fit-x.fit);
function rng(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Resample the answers and count how often each animal still wins
function stability(rows,n=1000){const r=rng(7),win=ANIMALS.map(()=>0);
 for(let j=0;j<n;j++)win[rank(trait(rows.map(()=>rows[r()*rows.length|0])))[0].i]++;
 return win.map(w=>w/n);}
// Agreement between the two opposite-worded statements on each axis, 0 to 1
function consistency(answers){let t=0;for(const k of K){const v=ITEMS.map((it,i)=>it.type==='scale'&&it.k===k?it.d*SCALE[answers[i]]:null).filter(x=>x!==null);t+=1-Math.abs(v[0]-v[1])/2}return t/K.length;}
function tiePlan(v){const r=rank(v);if(r[0].fit-r[1].fit>=.08)return[];
 const a=ANIMALS[r[0].i].q,b=ANIMALS[r[1].i].q;
 return K.map((k,i)=>[i,Math.abs(a[i]-b[i])]).sort((x,y)=>y[1]-x[1]).slice(0,3).map(x=>x[0]);}
if(typeof module!=='undefined')module.exports={AXES,K,ANIMALS,ITEMS,TIES,SCALE,loads,trait,cos,rank,rng,stability,consistency,tiePlan};
