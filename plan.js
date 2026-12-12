// Workout schedule tab. Uses data, vi, fold, load, store, work, setsFor and openDetail from index.html.
(()=>{
const DAYS=["Thứ 2","Thứ 3","Thứ 4","Thứ 5","Thứ 6","Thứ 7","Chủ nhật"];
const KEY="gymverse-plan-v1";
const index=name=>data.findIndex(x=>x[0]===name);
const item=([name,sets,reps])=>({name,sets,reps});
const day=(title,list)=>({title,items:list.map(item)});
const REST={title:"",items:[]};

const fullA=day("Toàn thân A",[["Goblet Squat",3,"10"],["Dumbbell Bench Press",3,"10"],["Lat Pulldown",3,"10"],["Romanian Deadlift",3,"10"],["Dumbbell Shoulder Press",2,"12"],["Plank",3,"30 giây"]]);
const fullB=day("Toàn thân B",[["Leg Press",3,"12"],["Chest Press Machine",3,"12"],["Seated Cable Row",3,"12"],["Hip Thrust",3,"10"],["Lateral Raise",2,"15"],["Crunch",3,"15"]]);
const upperA=day("Thân trên A",[["Barbell Bench Press",4,"6-8"],["Barbell Bent-Over Row",4,"8"],["Dumbbell Shoulder Press",3,"10"],["Lat Pulldown",3,"10"],["Barbell Curl",3,"12"],["Triceps Pushdown",3,"12"]]);
const lowerA=day("Thân dưới A",[["Barbell Back Squat",4,"6-8"],["Romanian Deadlift",3,"8-10"],["Walking Lunge",3,"12"],["Lying Leg Curl",3,"12"],["Standing Calf Raise",4,"15"],["Hanging Knee Raise",3,"12"]]);
const upperB=day("Thân trên B",[["Incline Dumbbell Press",4,"10"],["Chest-Supported Row",4,"10"],["Lateral Raise",3,"15"],["Face Pull",3,"15"],["Hammer Curl",3,"12"],["Overhead Triceps Extension",3,"12"]]);
const lowerB=day("Thân dưới B",[["Leg Press",4,"12"],["Hip Thrust",4,"10"],["Bulgarian Split Squat",3,"10"],["Leg Extension",3,"15"],["Seated Calf Raise",4,"15"],["Cable Crunch",3,"15"]]);
const push=day("Push · Đẩy",[["Barbell Bench Press",4,"8"],["Incline Dumbbell Press",3,"10"],["Dumbbell Shoulder Press",3,"10"],["Lateral Raise",3,"15"],["Cable Chest Fly",3,"12"],["Triceps Pushdown",3,"12"]]);
const pull=day("Pull · Kéo",[["Lat Pulldown",4,"10"],["Seated Cable Row",3,"10"],["One-Arm Dumbbell Row",3,"10"],["Face Pull",3,"15"],["Barbell Curl",3,"12"],["Hammer Curl",3,"12"]]);
const legs=day("Legs · Chân",[["Barbell Back Squat",4,"8"],["Romanian Deadlift",3,"10"],["Leg Press",3,"12"],["Lying Leg Curl",3,"12"],["Standing Calf Raise",4,"15"],["Plank",3,"45 giây"]]);

const SUGGESTED=[
 {name:"Full body · 3 buổi/tuần",who:"Cho người mới hoặc ít thời gian.",days:[fullA,REST,fullB,REST,fullA,REST,REST]},
 {name:"Upper / Lower · 4 buổi/tuần",who:"Đã tập quen, muốn tăng đều sức mạnh và cơ.",days:[upperA,lowerA,REST,upperB,lowerB,REST,REST]},
 {name:"Push / Pull / Legs · 6 buổi/tuần",who:"Đã có nền tảng và hồi phục tốt.",days:[push,pull,legs,push,pull,legs,REST]}
];

const copy=v=>JSON.parse(JSON.stringify(v));
const emptyPlan=()=>DAYS.map(()=>copy(REST));
const saved=load(KEY);
let plan=Array.isArray(saved)&&saved.length===7?saved:emptyPlan();
const save=()=>store(KEY,plan);
const today=()=>(new Date().getDay()+6)%7;

const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const button=(cls,text,onclick,label)=>{const b=el("button",cls,text);b.type="button";b.onclick=onclick;if(label)b.setAttribute("aria-label",label);return b};

// Opening an exercise from a day makes "next" follow that day, and pre-fills its target sets.
let queue=null,target=null;
const baseSetsFor=setsFor;
setsFor=name=>{
  const t=target&&target[name];
  if(t&&!work.current[name]&&!work.last[name])return Array.from({length:t.sets},()=>({kg:0,reps:parseInt(t.reps,10)||10,rir:2,done:false}));
  return baseSetsFor(name);
};
function openFromDay(items,name){
  queue=items.map(i=>index(i.name)).filter(i=>i>=0);
  target=Object.fromEntries(items.map(i=>[i.name,i]));
  openDetail(index(name));
}
const nextInLibrary=$("nextExercise").onclick;
$("nextExercise").onclick=()=>{
  const pos=queue?queue.indexOf(currentExercise):-1;
  pos<0?nextInLibrary():openDetail(queue[(pos+1)%queue.length]);
};
$("cards").addEventListener("click",()=>{queue=null;target=null},true);

function renderDay(d,n){
  const card=el("section","day"+(n===today()?" today":""));
  const head=el("div","day-head");
  head.append(el("b","",DAYS[n]+(n===today()?" · Hôm nay":"")));
  const title=el("input","day-title");title.value=d.title;title.placeholder="Tên buổi (vd: Ngực + tay sau)";title.setAttribute("aria-label","Tên buổi "+DAYS[n]);
  title.onchange=()=>{d.title=title.value.trim();save()};
  head.append(title);card.append(head);
  if(!d.items.length)card.append(el("p","day-empty","Chưa có bài · ngày nghỉ"));
  d.items.forEach((it,k)=>{
    const row=el("div","plan-row");
    row.append(button("plan-name",it.name,()=>openFromDay(d.items,it.name)));
    const sets=el("input","plan-num");sets.type="number";sets.min="1";sets.max="20";sets.value=it.sets;sets.setAttribute("aria-label","Số set "+it.name);
    sets.onchange=()=>{it.sets=Math.min(20,Math.max(1,parseInt(sets.value,10)||1));sets.value=it.sets;save()};
    const reps=el("input","plan-num wide");reps.value=it.reps;reps.setAttribute("aria-label","Số reps "+it.name);
    reps.onchange=()=>{it.reps=reps.value.trim()||"10";reps.value=it.reps;save()};
    const up=button("plan-icon","↑",()=>{d.items.splice(k-1,0,...d.items.splice(k,1));save();render()},"Đưa lên "+it.name);up.disabled=k===0;
    const del=button("plan-icon","✕",()=>{d.items.splice(k,1);save();render()},"Xóa "+it.name);
    row.append(sets,el("span","plan-x","×"),reps,up,del);card.append(row);
  });
  const actions=el("div","day-actions");
  actions.append(button("btn","＋ Thêm bài",()=>openPicker(n)));
  if(d.items.length)actions.append(button("btn start","▶ Bắt đầu tập",()=>openFromDay(d.items,d.items[0].name)));
  card.append(actions);return card;
}

const FIRST_KEY="gymverse-first-weeks-v1";
let firstWeeks=load(FIRST_KEY)===true;
function programItems(d){return d.items.map(([name,sets,reps,rest,note])=>({name,sets:firstWeeks?Math.min(2,sets):sets,reps,rest,note}))}
function renderProgram(root){
  const P=window.PROGRAM;
  const intro=el("section","day wide");
  intro.append(el("h3","",P.name));
  const list=el("ul","prog-tips");P.tips.forEach(t=>list.append(el("li","",t)));
  const label=el("label","prog-check"),box=el("input");box.type="checkbox";box.checked=firstWeeks;
  box.onchange=()=>{firstWeeks=box.checked;store(FIRST_KEY,firstWeeks);render()};
  label.append(box," Đang trong 2 tuần đầu (tối đa 2 hiệp mỗi bài)");
  intro.append(list,label,button("btn start","Chép sang Lịch của t",()=>{
    if(plan.some(d=>d.items.length||d.title)&&!confirm("Lịch của t đang có nội dung. Thay bằng “"+P.name+"”?"))return;
    plan=P.days.map(d=>({title:d.title,items:programItems(d).map(({name,sets,reps})=>({name,sets,reps}))}));save();show("mine");
  }));
  root.append(intro);
  P.days.forEach((d,n)=>{
    const card=el("section","day"+(n===today()?" today":""));
    card.append(el("h3","",DAYS[n]+" · "+(d.items.length?d.title:"Nghỉ")+(n===today()?" (hôm nay)":"")));
    if(!d.items.length){root.append(card);return}
    const items=programItems(d),total=items.reduce((sum,i)=>sum+i.sets,0);
    card.append(el("p","day-empty",d.focus+" · "+d.time+" · "+items.length+" bài, "+total+" hiệp"));
    const warm=el("details","sug-day");warm.append(el("summary","","Khởi động (8–10 phút)"));d.warmup.forEach(w=>warm.append(el("div","sug-item",w)));
    card.append(warm);
    items.forEach((it,k)=>{
      const row=el("div","prog-row");
      row.append(el("span","prog-num",String(k+1)),button("plan-name",it.name,()=>openFromDay(items,it.name)),el("b","prog-sets",it.sets+" × "+it.reps.replace("-","–")));
      row.append(el("small","",data[index(it.name)][1]+" · Nghỉ "+it.rest+(it.note?" · "+it.note:"")));
      card.append(row);
    });
    card.append(el("p","prog-cardio","Cardio: "+d.cardio));
    const sheet=el("details","sug-day");sheet.append(el("summary","","Xem bảng gốc"));
    const link=el("a");link.href="assets/schedule/t"+(n+2)+".webp";link.target="_blank";link.rel="noopener";
    const img=el("img","prog-sheet");img.src=link.getAttribute("href");img.loading="lazy";img.alt="Bảng lịch "+DAYS[n];
    link.append(img);sheet.append(link);card.append(sheet);
    card.append(button("btn start","▶ Bắt đầu tập",()=>openFromDay(items,items[0].name)));
    root.append(card);
  });
}

function renderSuggestion(s){
  const card=el("section","day");
  card.append(el("h3","",s.name),el("p","day-empty",s.who));
  s.days.forEach((d,n)=>{
    const block=el("details","sug-day");
    block.append(el("summary","",DAYS[n]+" · "+(d.items.length?d.title:"Nghỉ")));
    d.items.forEach(it=>block.append(el("div","sug-item",it.name+" — "+it.sets+" × "+it.reps)));
    card.append(block);
  });
  card.append(button("btn start","Dùng lịch này",()=>{
    if(plan.some(d=>d.items.length||d.title)&&!confirm("Lịch của t đang có nội dung. Thay bằng “"+s.name+"”?"))return;
    plan=copy(s.days);save();show("mine");
  }));
  return card;
}

let view="mine";
function render(){
  const root=$("planBody");root.innerHTML="";
  if(view==="mine")plan.forEach((d,n)=>root.append(renderDay(d,n)));
  else if(view==="program")renderProgram(root);
  else SUGGESTED.forEach(s=>root.append(renderSuggestion(s)));
  $("planHint").textContent=view==="mine"
    ?"Tự xếp bài cho từng ngày. Lịch lưu trên trình duyệt này."
    :view==="program"?"Bấm tên bài để xem hướng dẫn và ghi set."
    :"Lịch tham khảo, chọn xong vẫn sửa được. Khởi động trước khi tập, chọn mức tạ kiểm soát được.";
  $("planClear").hidden=view!=="mine";
}
function show(v){view=v;$("planMine").classList.toggle("active",v==="mine");$("planSuggest").classList.toggle("active",v==="suggest");$("planProgram").classList.toggle("active",v==="program");render()}

let pickDay=0;
function renderPicker(){
  const q=fold($("pickQ").value.trim()),root=$("pickList");root.innerHTML="";
  data.filter(x=>!q||fold([x[0],x[1],x[2],vi[x[2]]].join(" ")).includes(q)).forEach(x=>{
    const added=plan[pickDay].items.some(i=>i.name===x[0]);
    const b=button("pick-item"+(added?" added":""),"",()=>{
      const items=plan[pickDay].items,k=items.findIndex(i=>i.name===x[0]);
      k<0?items.push({name:x[0],sets:3,reps:"10"}):items.splice(k,1);
      save();const top=root.scrollTop;renderPicker();root.scrollTop=top;render();
    });
    b.append(el("span","",x[0]),el("small","",x[1]+" · "+(vi[x[2]]||x[2])),el("i","",added?"✓":"＋"));
    root.append(b);
  });
  if(!root.children.length)root.append(el("p","day-empty","Không tìm thấy bài nào."));
}
function openPicker(n){pickDay=n;$("pickTitle").textContent="Thêm bài · "+DAYS[n];$("pickQ").value="";renderPicker();$("picker").classList.add("show");$("pickQ").focus()}
const closePicker=()=>$("picker").classList.remove("show");
$("pickClose").onclick=closePicker;$("pickDone").onclick=closePicker;
$("pickQ").addEventListener("input",renderPicker);
$("picker").addEventListener("click",e=>{if(e.target===$("picker"))closePicker()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePicker()});

$("planMine").onclick=()=>show("mine");
$("planSuggest").onclick=()=>show("suggest");
$("planProgram").onclick=()=>show("program");
$("planClear").onclick=()=>{if(confirm("Xóa toàn bộ lịch của t?")){plan=emptyPlan();save();render()}};

function page(name){
  const isPlan=name==="plan";
  $("planPage").hidden=!isPlan;$("libraryPage").hidden=isPlan;
  $("navPlan").classList.toggle("active",isPlan);$("navLibrary").classList.toggle("active",!isPlan);
  store("gymverse-page-v1",name);
}
$("navPlan").onclick=()=>page("plan");
$("navLibrary").onclick=()=>page("library");
show("mine");page(load("gymverse-page-v1")==="plan"?"plan":"library");
})();
