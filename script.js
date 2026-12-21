const BANK=[
 {name:'Push-Ups',muscle:'Chest',equip:['none','dumbbell','gym'],type:'reps'},
 {name:'Bodyweight Squats',muscle:'Legs',equip:['none','dumbbell','gym'],type:'reps'},
 {name:'Glute Bridge',muscle:'Glutes',equip:['none','dumbbell','gym'],type:'reps'},
 {name:'Plank Hold',muscle:'Core',equip:['none','dumbbell','gym'],type:'time'},
 {name:'Mountain Climbers',muscle:'Cardio',equip:['none','dumbbell','gym'],type:'time'},
 {name:'Lunges',muscle:'Legs',equip:['none','dumbbell','gym'],type:'reps'},
 {name:'Pike Push-Ups',muscle:'Shoulders',equip:['none','dumbbell','gym'],type:'reps'},
 {name:'Dead Bug',muscle:'Core',equip:['none','dumbbell','gym'],type:'reps'},
 {name:'Jumping Jacks',muscle:'Cardio',equip:['none','dumbbell','gym'],type:'time'},
 {name:'Wall Sit',muscle:'Legs',equip:['none','dumbbell','gym'],type:'time'},
 {name:'Dumbbell Goblet Squat',muscle:'Legs',equip:['dumbbell','gym'],type:'reps'},
 {name:'Dumbbell Row',muscle:'Back',equip:['dumbbell','gym'],type:'reps'},
 {name:'Dumbbell Shoulder Press',muscle:'Shoulders',equip:['dumbbell','gym'],type:'reps'},
 {name:'Romanian Deadlift',muscle:'Hamstrings',equip:['dumbbell','gym'],type:'reps'},
 {name:'Bicep Curls',muscle:'Arms',equip:['dumbbell','gym'],type:'reps'},
 {name:'Bench Press',muscle:'Chest',equip:['gym'],type:'reps'},
 {name:'Lat Pulldown',muscle:'Back',equip:['gym'],type:'reps'},
 {name:'Leg Press',muscle:'Legs',equip:['gym'],type:'reps'},
 {name:'Cable Fly',muscle:'Chest',equip:['gym'],type:'reps'},
 {name:'Seated Cable Row',muscle:'Back',equip:['gym'],type:'reps'}
];
function planFor(goal,level){const base={strength:{sets:5,reps:'4–6 reps',rest:'90s'},muscle:{sets:4,reps:'8–12 reps',rest:'60s'},fat:{sets:3,reps:'14–18 reps',rest:'30s'},fitness:{sets:3,reps:'10–14 reps',rest:'45s'}}[goal];
 const adj=level==='beginner'?-1:level==='advanced'?1:0;return{sets:Math.max(2,base.sets+adj),reps:base.reps,rest:base.rest};}
if(typeof module!=='undefined')module.exports={BANK,planFor};
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id);let current=[];
function generate(){const goal=$('goal').value,level=$('level').value,equip=$('equip').value,mins=+$('mins').value;
 const pool=BANK.filter(e=>e.equip.includes(equip)).sort(()=>Math.random()-.5);
 const count=mins<=20?5:mins<=35?7:9;const picked=[];const used=new Set();
 for(const e of pool){if(picked.length>=count)break;if(used.has(e.muscle)&&picked.length<count-2)continue;picked.push(e);used.add(e.muscle);}
 for(const e of pool){if(picked.length>=count)break;if(!picked.includes(e))picked.push(e);}
 const plan=planFor(goal,level);
 current=picked.map(e=>({name:e.name,muscle:e.muscle,detail:plan.sets+' sets × '+(e.type==='time'?(level==='advanced'?'45 seconds':level==='beginner'?'20 seconds':'35 seconds'):plan.reps)+' · rest '+plan.rest}));
 $('routine').innerHTML=current.map((e,i)=>'<div class="item"><span class="pill">'+(i+1)+'</span><div class="grow"><b>'+e.name+'</b><div class="muted">'+e.muscle+' · '+e.detail+'</div></div></div>').join('');
 $('exCount').textContent=current.length;$('estTime').textContent='~'+mins+' min';
 $('focus').textContent=$('goal').selectedOptions[0].textContent;
 $('msg').textContent='✓ Fresh routine ready. Warm up first, keep good form, rest as shown.';}
$('genBtn').onclick=generate;
$('copyBtn').onclick=async()=>{if(!current.length)generate();
 const text='ERA WORKOUT — '+$('focus').textContent+'\n'+current.map((e,i)=>(i+1)+'. '+e.name+' ('+e.muscle+') — '+e.detail).join('\n');
 try{await navigator.clipboard.writeText(text);$('msg').textContent='✓ Routine copied to clipboard.';}
 catch(e){$('msg').textContent='Copy was blocked by the browser — select the routine text manually.';}};
generate();
}
