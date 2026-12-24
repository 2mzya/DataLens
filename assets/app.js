"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=(n,d=2)=>n==null||!isFinite(n)?"—":Number(n).toLocaleString(undefined,{maximumFractionDigits:d});
const isNum=v=>v!==""&&v!=null&&isFinite(Number(String(v).replace(/,/g,"")));
const num=v=>Number(String(v).replace(/,/g,""));
const isDate=v=>/^\d{4}-\d{2}-\d{2}/.test(String(v))&&!isNaN(Date.parse(v));
const I18N={
en:{eyebrow:"Data Science ✦ Privacy-first analytics",badge:"✦ 100% private — your data never leaves this device",h1a:"Data, clearly seen.",intro:"A complete data workbench in one page: import CSV, TSV or JSON, clean it, build pivots and formulas, chart it, run regression, detect outliers, join datasets and export reports — in English or Arabic, with nothing uploaded.",trySample:"Try a sample dataset",importData:"Import your data",shortcuts:"shortcuts",ad:"Ad slot — your ad here",importTitle:"1 · Import",dropTitle:"Drop CSV, TSV or JSON files here",dropSub:"or click to choose files — multiple files become separate datasets",datasetName:"Dataset name",pastePh:"…or paste CSV / TSV / JSON here",addPasted:"Add pasted data",gallery:"Sample datasets gallery",workspace:"2 · Workspace",empty:"No dataset yet — import data or load a sample above.",duplicate:"Duplicate",rename:"Rename",undo:"Undo",delete:"Delete",searchRows:"Search rows…",statsTitle:"Column statistics & quality audit",qualityScore:"Data quality score / 100",cleanTitle:"Cleaning studio",cleanSub:"Every action is undoable and applied to the active dataset.",dedupe:"Remove duplicate rows",trim:"Trim whitespace",emptyRows:"Remove empty rows",emptyCols:"Remove empty columns",column:"Column",fillMissing:"Fill missing with",apply:"Apply",caseLabel:"Text case",convertTo:"Convert column to",formulaTitle:"Formula column",formulaSub:"Reference columns as",newColName:"New column name",addColumn:"Add column",pivotTitle:"Pivot table builder",rows:"Rows",columns:"Columns",values:"Values",aggregate:"Aggregate",build:"Build",saveAsDataset:"Save as dataset",chartsTitle:"Chart studio",chartType:"Type",draw:"Draw",downloadPng:"Download PNG",analysisTitle:"Correlation, regression & outliers",corrTitle:"Correlation matrix (Pearson)",regTitle:"Linear regression",fit:"Fit",predictAt:"Predict Y at X =",outlierTitle:"Outlier detection",method:"Method",detect:"Detect",removeOutliers:"Remove outlier rows",joinTitle:"Merge / join datasets",leftDs:"Left dataset",rightDs:"Right dataset",key:"Key",joinType:"Join",join:"Join",exportTitle:"Export",mdReport:"Markdown report",htmlReport:"HTML report",copyMd:"Copy Markdown",exportSub:"Reports include the quality audit, column statistics and correlations of the active dataset.",faqTitle:"Questions",faq1q:"Is my data uploaded anywhere?",faq1a:"No. Everything runs in your browser. Datasets you keep are stored only in this browser's local storage on your device.",faq2q:"What formats are supported?",faq2a:"CSV and TSV with automatic delimiter detection, and JSON arrays of objects. Export to CSV, JSON, Markdown and standalone HTML reports.",faq3q:"Can I work in Arabic?",faq3a:"Yes — switch the whole studio between English and Arabic with the language button; layout direction follows automatically.",helpTitle:"Keyboard shortcuts",helpOpen:"Import files",helpSave:"Export active dataset as CSV",helpUndo:"Undo last cleaning step",helpPanels:"Switch studio panel",helpToggle:"Show / hide this help",helpClose:"Close dialogs",close:"Close",footerTag:"A Mohamad Z project · Free data analysis in your browser · Your data stays on your device",rights:"All rights reserved. No part of this website may be copied, modified or distributed without prior written permission.",panels:{stats:"Statistics",clean:"Cleaning",pivot:"Pivot",charts:"Charts",analysis:"Analysis",join:"Join",export:"Export"},rowsWord:"rows",colsWord:"columns",saved:"Saved locally ✓",load:"Load",added:"added",noNumeric:"needs numeric columns",showing:"Showing",of:"of"},
ar:{eyebrow:"علم البيانات ✦ تحليلات تحترم الخصوصية",badge:"✦ خصوصية كاملة — بياناتك لا تغادر هذا الجهاز",h1a:"بياناتك، بوضوح تام.",intro:"منصة بيانات متكاملة في صفحة واحدة: استورد CSV أو TSV أو JSON، نظّف البيانات، أنشئ الجداول المحورية والمعادلات، ارسم المخططات، نفّذ الانحدار، اكتشف القيم الشاذة، ادمج مجموعات البيانات وصدّر التقارير — بالعربية أو الإنجليزية، دون رفع أي شيء.",trySample:"جرّب مجموعة بيانات جاهزة",importData:"استورد بياناتك",shortcuts:"الاختصارات",ad:"مساحة إعلانية — إعلانك هنا",importTitle:"١ · الاستيراد",dropTitle:"أسقط ملفات CSV أو TSV أو JSON هنا",dropSub:"أو انقر لاختيار الملفات — كل ملف يصبح مجموعة بيانات مستقلة",datasetName:"اسم مجموعة البيانات",pastePh:"…أو الصق CSV / TSV / JSON هنا",addPasted:"إضافة البيانات الملصقة",gallery:"معرض مجموعات البيانات الجاهزة",workspace:"٢ · مساحة العمل",empty:"لا توجد بيانات بعد — استورد بيانات أو حمّل نموذجًا من الأعلى.",duplicate:"تكرار",rename:"إعادة تسمية",undo:"تراجع",delete:"حذف",searchRows:"ابحث في الصفوف…",statsTitle:"إحصائيات الأعمدة وتدقيق الجودة",qualityScore:"درجة جودة البيانات / 100",cleanTitle:"استوديو التنظيف",cleanSub:"كل إجراء قابل للتراجع ويُطبّق على مجموعة البيانات النشطة.",dedupe:"إزالة الصفوف المكررة",trim:"قصّ المسافات الزائدة",emptyRows:"إزالة الصفوف الفارغة",emptyCols:"إزالة الأعمدة الفارغة",column:"العمود",fillMissing:"ملء القيم المفقودة بـ",apply:"تطبيق",caseLabel:"حالة النص",convertTo:"تحويل العمود إلى",formulaTitle:"عمود معادلة",formulaSub:"اشر إلى الأعمدة بصيغة",newColName:"اسم العمود الجديد",addColumn:"إضافة عمود",pivotTitle:"منشئ الجدول المحوري",rows:"الصفوف",columns:"الأعمدة",values:"القيم",aggregate:"التجميع",build:"إنشاء",saveAsDataset:"حفظ كمجموعة بيانات",chartsTitle:"استوديو المخططات",chartType:"النوع",draw:"رسم",downloadPng:"تنزيل PNG",analysisTitle:"الارتباط والانحدار والقيم الشاذة",corrTitle:"مصفوفة الارتباط (بيرسون)",regTitle:"الانحدار الخطي",fit:"ملاءمة",predictAt:"توقّع Y عند X =",outlierTitle:"اكتشاف القيم الشاذة",method:"الطريقة",detect:"اكتشاف",removeOutliers:"إزالة صفوف القيم الشاذة",joinTitle:"دمج / ربط مجموعات البيانات",leftDs:"المجموعة اليسرى",rightDs:"المجموعة اليمنى",key:"المفتاح",joinType:"نوع الربط",join:"ربط",exportTitle:"التصدير",mdReport:"تقرير Markdown",htmlReport:"تقرير HTML",copyMd:"نسخ Markdown",exportSub:"تشمل التقارير تدقيق الجودة وإحصائيات الأعمدة والارتباطات لمجموعة البيانات النشطة.",faqTitle:"أسئلة شائعة",faq1q:"هل تُرفع بياناتي إلى أي مكان؟",faq1a:"لا. كل شيء يعمل في متصفحك، ومجموعات البيانات تُحفظ فقط في التخزين المحلي لهذا المتصفح على جهازك.",faq2q:"ما الصيغ المدعومة؟",faq2a:"CSV وTSV مع اكتشاف تلقائي للفاصل، ومصفوفات JSON. والتصدير إلى CSV وJSON وMarkdown وتقارير HTML مستقلة.",faq3q:"هل يمكنني العمل بالإنجليزية؟",faq3a:"نعم — بدّل الاستوديو كاملًا بين العربية والإنجليزية بزر اللغة، ويتغيّر اتجاه التخطيط تلقائيًا.",helpTitle:"اختصارات لوحة المفاتيح",helpOpen:"استيراد الملفات",helpSave:"تصدير مجموعة البيانات النشطة CSV",helpUndo:"التراجع عن آخر خطوة تنظيف",helpPanels:"التبديل بين لوحات الاستوديو",helpToggle:"إظهار / إخفاء هذه المساعدة",helpClose:"إغلاق النوافذ",close:"إغلاق",footerTag:"مشروع محمد زاهر · تحليل بيانات مجاني في متصفحك · بياناتك تبقى على جهازك",rights:"جميع الحقوق محفوظة. يُمنع نسخ هذا الموقع أو تعديله أو توزيعه دون إذن كتابي مسبق.",panels:{stats:"الإحصائيات",clean:"التنظيف",pivot:"المحوري",charts:"المخططات",analysis:"التحليل",join:"الدمج",export:"التصدير"},rowsWord:"صف",colsWord:"عمود",saved:"حُفظ محليًا ✓",load:"تحميل",added:"أُضيفت",noNumeric:"يحتاج أعمدة رقمية",showing:"عرض",of:"من"}};
let lang=localStorage.getItem("dl-lang")||"en";
const t=k=>(I18N[lang]&&I18N[lang][k])||I18N.en[k]||k;
let datasets=[],activeId=null,undoStack=[],sortState={col:-1,dir:1},pivotResult=null,outlierRows=[],regModel=null;
const active=()=>datasets.find(d=>d.id===activeId)||null;
function uid(){return "ds"+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function persist(){try{localStorage.setItem("dl-studio",JSON.stringify({datasets,activeId}));$("saveState").textContent=t("saved")}catch(e){$("saveState").textContent=""}}
function restore(){try{const s=JSON.parse(localStorage.getItem("dl-studio")||"null");if(s&&Array.isArray(s.datasets)){datasets=s.datasets;activeId=s.activeId}}catch(e){}}
function snapshot(){const d=active();if(d)undoStack.push(JSON.stringify(d));if(undoStack.length>30)undoStack.shift()}
function detectDelimiter(text){const first=(text.split(/\r?\n/).find(l=>l.trim())||"");let best=",",bestN=-1;[",",";","\t","|"].forEach(c=>{const n=first.split(c).length;if(n>bestN){bestN=n;best=c}});return best}
function parseDelimited(text){
  const delim=detectDelimiter(text),rows=[];let row=[],cell="",q=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
    else if(c==='"')q=true;
    else if(c===delim){row.push(cell);cell=""}
    else if(c==="\n"||c==="\r"){if(c==="\r"&&text[i+1]==="\n")i++;row.push(cell);cell="";rows.push(row);row=[]}
    else cell+=c}
  if(cell!==""||row.length){row.push(cell);rows.push(row)}
  return rows.filter(r=>r.some(c=>String(c).trim()!==""));
}
function rowsToDataset(name,rows){
  if(!rows.length)throw new Error("empty");
  let cols=rows[0].map((c,i)=>String(c).trim()||("col_"+(i+1)));
  const seen={};cols=cols.map(c=>{seen[c]=(seen[c]||0)+1;return seen[c]>1?c+"_"+seen[c]:c});
  const data=rows.slice(1).map(r=>cols.map((_,i)=>r[i]==null?"":String(r[i])));
  return {id:uid(),name,cols,rows:data};
}
function parseAny(name,text){
  const trimmed=text.trim();
  if(trimmed.startsWith("[")||trimmed.startsWith("{")){
    const j=JSON.parse(trimmed);
    const arr=Array.isArray(j)?j:(j.data||j.rows||j.records||null);
    if(!Array.isArray(arr)||!arr.length)throw new Error("JSON must be an array of objects");
    if(Array.isArray(arr[0]))return rowsToDataset(name,arr.map(r=>r.map(v=>v==null?"":String(v))));
    const cols=[...new Set(arr.flatMap(o=>Object.keys(o||{})))];
    return {id:uid(),name,cols,rows:arr.map(o=>cols.map(c=>o&&o[c]!=null?String(o[c]):""))};
  }
  return rowsToDataset(name,parseDelimited(text));
}
function addDataset(ds){datasets.push(ds);activeId=ds.id;undoStack=[];persist();renderAll()}
function colValues(ds,i){return ds.rows.map(r=>r[i])}
function numericCols(ds){return ds.cols.map((c,i)=>({c,i})).filter(({i})=>{const v=colValues(ds,i).filter(x=>String(x).trim()!=="");return v.length&&v.filter(isNum).length/v.length>=0.8})}
function colType(ds,i){const v=colValues(ds,i).filter(x=>String(x).trim()!=="");if(!v.length)return "empty";if(v.filter(isNum).length/v.length>=0.8)return "number";if(v.filter(isDate).length/v.length>=0.8)return "date";return "text"}
function quantile(sorted,q){if(!sorted.length)return null;const p=(sorted.length-1)*q,b=Math.floor(p),r=p-b;return sorted[b]+(sorted[b+1]!=null?(sorted[b+1]-sorted[b])*r:0)}
function statsFor(ds,i){
  const vals=colValues(ds,i),present=vals.filter(v=>String(v).trim()!=="");
  const type=colType(ds,i),uniq=new Set(present).size;
  const freq={};present.forEach(v=>freq[v]=(freq[v]||0)+1);
  const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const s={name:ds.cols[i],type,count:present.length,missing:vals.length-present.length,unique:uniq,top};
  if(type==="number"){
    const ns=present.filter(isNum).map(num).sort((a,b)=>a-b);
    s.mean=ns.reduce((a,b)=>a+b,0)/ns.length;s.median=quantile(ns,.5);s.min=ns[0];s.max=ns[ns.length-1];
    s.q1=quantile(ns,.25);s.q3=quantile(ns,.75);
    s.sd=Math.sqrt(ns.reduce((a,b)=>a+(b-s.mean)**2,0)/Math.max(1,ns.length-1));
    const iqr=s.q3-s.q1;s.outliers=ns.filter(v=>v<s.q1-1.5*iqr||v>s.q3+1.5*iqr).length;
  }
  return s;
}
function quality(ds){
  const cells=ds.rows.length*ds.cols.length||1;
  let missing=0;ds.rows.forEach(r=>r.forEach(v=>{if(String(v).trim()==="")missing++}));
  const seen=new Set();let dup=0;ds.rows.forEach(r=>{const k=r.join("\u0001");if(seen.has(k))dup++;seen.add(k)});
  const issues=[];let score=100;
  const missPct=missing/cells*100;
  if(missing){score-=Math.min(40,missPct*1.2);issues.push(missing+" missing cells ("+fmt(missPct,1)+"%)")}
  if(dup){score-=Math.min(20,dup/Math.max(1,ds.rows.length)*40);issues.push(dup+" duplicate rows")}
  ds.cols.forEach((c,i)=>{const s=statsFor(ds,i);
    if(s.unique<=1&&ds.rows.length>1){score-=5;issues.push("Column "+c+" is constant")}
    if(s.missing>ds.rows.length*0.5){score-=5;issues.push("Column "+c+" is mostly empty")}
    if(s.outliers){score-=Math.min(8,s.outliers);issues.push(s.outliers+" outliers in "+c)}});
  if(!issues.length)issues.push(lang==="ar"?"لا مشاكل مكتشفة ✦":"No issues detected ✦");
  return {score:Math.max(0,Math.round(score)),issues,missing,dup};
}
function pearson(xs,ys){
  const pairs=xs.map((x,i)=>[x,ys[i]]).filter(p=>isFinite(p[0])&&isFinite(p[1]));
  if(pairs.length<3)return null;
  const mx=pairs.reduce((a,p)=>a+p[0],0)/pairs.length,my=pairs.reduce((a,p)=>a+p[1],0)/pairs.length;
  let n=0,dx=0,dy=0;pairs.forEach(p=>{n+=(p[0]-mx)*(p[1]-my);dx+=(p[0]-mx)**2;dy+=(p[1]-my)**2});
  return dx&&dy?n/Math.sqrt(dx*dy):null;
}
function regression(ds,xi,yi){
  const pairs=ds.rows.map(r=>[num(r[xi]),num(r[yi])]).filter(p=>isFinite(p[0])&&isFinite(p[1])&&String(p[0])!=="");
  const clean=ds.rows.filter(r=>isNum(r[xi])&&isNum(r[yi])).map(r=>[num(r[xi]),num(r[yi])]);
  if(clean.length<3)return null;
  const mx=clean.reduce((a,p)=>a+p[0],0)/clean.length,my=clean.reduce((a,p)=>a+p[1],0)/clean.length;
  let n=0,d=0;clean.forEach(p=>{n+=(p[0]-mx)*(p[1]-my);d+=(p[0]-mx)**2});
  const slope=d?n/d:0,intercept=my-slope*mx;
  const ssTot=clean.reduce((a,p)=>a+(p[1]-my)**2,0);
  const ssRes=clean.reduce((a,p)=>a+(p[1]-(slope*p[0]+intercept))**2,0);
  return {slope,intercept,r2:ssTot?1-ssRes/ssTot:0,r:pearson(clean.map(p=>p[0]),clean.map(p=>p[1])),pairs:clean};
}
function sampleSales(){
  const regions=["North","South","East","West"],products=["Dates","Coffee","Honey","Olive Oil","Spices"],rows=[];
  let seed=7;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
  for(let m=1;m<=12;m++)regions.forEach((rg,ri)=>products.forEach((p,pi)=>{
    const qty=Math.round(20+rnd()*180),price=[8,14,22,18,6][pi];
    rows.push(["2026-"+String(m).padStart(2,"0")+"-01",rg,p,String(qty),String(price),String(qty*price),rnd()<0.06?"":String(Math.round(rnd()*12))]);
  }));
  rows.push(rows[3].slice());
  return {id:uid(),name:"Sample · Sales 2026",cols:["date","region","product","qty","price","revenue","returns"],rows};
}
function sampleStudents(){
  const names=["Sara","Omar","Layla","Yusuf","Noura","Khalid","Mariam","Tariq","Hana","Bilal","Aisha","Rami","Dina","Faris","Lina","Ziad","Rana","Huda","Sami","Noor"];
  const rows=names.map((n,i)=>{const math=45+((i*37)%55),eng=50+((i*29)%50),sci=40+((i*43)%60);
    return [n,["A","B","C"][i%3],String(math),String(eng),String(sci),String(Math.round((math+eng+sci)/3)),String(2+((i*13)%9))]});
  return {id:uid(),name:"Sample · Students",cols:["student","class","math","english","science","average","study_hours"],rows};
}
function sampleWeather(){
  const cities=["Muscat","Salalah","Nizwa","Sohar"],rows=[];
  let seed=13;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
  for(let d=1;d<=28;d++)cities.forEach((c,ci)=>{
    const base=[34,29,31,33][ci],temp=Math.round((base+Math.sin(d/4)*3+rnd()*2)*10)/10;
    rows.push(["2026-06-"+String(d).padStart(2,"0"),c,String(temp),String(Math.round(30+rnd()*50)),String(Math.round(rnd()*30)),ci===1?String(Math.round(rnd()*8*10)/10):"0"]);
  });
  return {id:uid(),name:"Sample · Weather",cols:["date","city","temp_c","humidity","wind_kmh","rain_mm"],rows};
}
const SAMPLES=[
 {key:"sales",en:"Sales 2026",ar:"مبيعات ٢٠٢٦",descEn:"Monthly sales by region and product, with a duplicate and missing values to clean.",descAr:"مبيعات شهرية حسب المنطقة والمنتج، مع تكرار وقيم مفقودة للتنظيف.",make:sampleSales},
 {key:"students",en:"Students",ar:"الطلاب",descEn:"Grades and study hours — perfect for regression and box plots.",descAr:"درجات وساعات مذاكرة — مثالية للانحدار والمخططات الصندوقية.",make:sampleStudents},
 {key:"weather",en:"Weather",ar:"الطقس",descEn:"Daily weather for four Omani cities — pivot and line-chart ready.",descAr:"طقس يومي لأربع مدن عمانية — جاهز للجداول المحورية والمخططات الخطية.",make:sampleWeather}];
function renderSamples(){
  $("samples").innerHTML=SAMPLES.map((s,i)=>'<div class="sample"><p class="eyebrow">✦ '+(lang==="ar"?"نموذج":"Sample")+'</p><h3>'+esc(lang==="ar"?s.ar:s.en)+'</h3><p>'+esc(lang==="ar"?s.descAr:s.descEn)+'</p><button type="button" data-sample="'+i+'">'+esc(t("load"))+' ↗</button></div>').join("");
  document.querySelectorAll("[data-sample]").forEach(b=>b.onclick=()=>{addDataset(SAMPLES[+b.dataset.sample].make());$("workspaceCard").scrollIntoView({behavior:"smooth"})});
}
function fillSelect(el,options,keep){
  const prev=keep?el.value:null;
  el.innerHTML=options.map(o=>'<option value="'+esc(o.v)+'">'+esc(o.label)+'</option>').join("");
  if(prev!=null&&options.some(o=>String(o.v)===String(prev)))el.value=prev;
}
function colOptions(ds,none){const o=ds?ds.cols.map((c,i)=>({v:i,label:c})):[];return none?[{v:"",label:"—"}].concat(o):o}
function renderTabs(){
  $("tabs").innerHTML=datasets.map(d=>'<button type="button" role="tab" class="tab'+(d.id===activeId?" active":"")+'" data-tab="'+d.id+'">'+esc(d.name)+' <span class="pill">'+d.rows.length+'</span></button>').join("");
  document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{activeId=b.dataset.tab;undoStack=[];persist();renderAll()});
  $("emptyState").classList.toggle("hidden",!!active());
  $("dsTools").classList.toggle("hidden",!active());
}
function renderPreview(){
  const ds=active();if(!ds)return;
  const q=($("rowSearch").value||"").toLowerCase();
  let rows=ds.rows.map((r,i)=>({r,i})).filter(x=>!q||x.r.join(" ").toLowerCase().includes(q));
  if(sortState.col>=0)rows.sort((a,b)=>{const x=a.r[sortState.col],y=b.r[sortState.col];
    return (isNum(x)&&isNum(y)?num(x)-num(y):String(x).localeCompare(String(y)))*sortState.dir});
  const shown=rows.slice(0,100);
  $("preview").innerHTML="<thead><tr><th>#</th>"+ds.cols.map((c,i)=>'<th class="sortable" data-sort="'+i+'">'+esc(c)+' <span class="pill">'+colType(ds,i)+'</span>'+(sortState.col===i?(sortState.dir>0?" ↑":" ↓"):"")+"</th>").join("")+"</tr></thead><tbody>"+
    shown.map(x=>"<tr><td>"+(x.i+1)+"</td>"+x.r.map(v=>"<td>"+esc(v)+"</td>").join("")+"</tr>").join("")+"</tbody>";
  document.querySelectorAll("[data-sort]").forEach(th=>th.onclick=()=>{const i=+th.dataset.sort;
    if(sortState.col===i)sortState.dir*=-1;else sortState={col:i,dir:1};renderPreview()});
  $("previewNote").textContent=t("showing")+" "+shown.length+" "+t("of")+" "+rows.length+" "+t("rowsWord");
  $("dsMeta").textContent=ds.name+" · "+ds.rows.length+" "+t("rowsWord")+" · "+ds.cols.length+" "+t("colsWord");
  const ql=quality(ds);
  $("kpis").innerHTML=[[ds.rows.length,t("rowsWord")],[ds.cols.length,t("colsWord")],[ql.missing,lang==="ar"?"خلايا مفقودة":"missing cells"],[ql.score+" / 100",t("qualityScore")]]
    .map(k=>'<div class="kpi"><div class="num">'+esc(k[0])+'</div><div class="lbl">'+esc(k[1])+"</div></div>").join("");
}
function renderStats(){
  const ds=active();
  if(!ds){$("statsTable").innerHTML="";$("qualityScore").textContent="—";$("issues").innerHTML="";return}
  const ql=quality(ds);
  $("qualityScore").textContent=ql.score;
  $("qualityScore").className="score "+(ql.score>=85?"good":ql.score>=60?"warn":"bad");
  $("qualityBar").style.width=ql.score+"%";
  $("issues").innerHTML=ql.issues.map(i=>"<li>"+esc(i)+"</li>").join("");
  const head=["Column","Type","Count","Missing","Unique","Mean","Median","SD","Min","Q1","Q3","Max","Outliers","Top values"];
  $("statsTable").innerHTML="<thead><tr>"+head.map(h=>"<th>"+h+"</th>").join("")+"</tr></thead><tbody>"+
    ds.cols.map((c,i)=>{const s=statsFor(ds,i);
      return "<tr><td><strong>"+esc(s.name)+"</strong></td><td>"+s.type+"</td><td>"+s.count+"</td><td>"+s.missing+"</td><td>"+s.unique+"</td><td>"+fmt(s.mean)+"</td><td>"+fmt(s.median)+"</td><td>"+fmt(s.sd)+"</td><td>"+fmt(s.min)+"</td><td>"+fmt(s.q1)+"</td><td>"+fmt(s.q3)+"</td><td>"+fmt(s.max)+"</td><td>"+(s.outliers||0)+"</td><td>"+esc(s.top.map(x=>x[0]+" ("+x[1]+")").join(", "))+"</td></tr>"}).join("")+"</tbody>";
}
function renderCorr(){
  const ds=active();if(!ds){$("corrTable").innerHTML="";return}
  const nc=numericCols(ds);
  if(nc.length<2){$("corrTable").innerHTML="<tbody><tr><td class='muted'>"+esc(t("noNumeric"))+"</td></tr></tbody>";return}
  $("corrTable").innerHTML="<thead><tr><th></th>"+nc.map(x=>"<th>"+esc(x.c)+"</th>").join("")+"</tr></thead><tbody>"+
    nc.map(a=>"<tr><th>"+esc(a.c)+"</th>"+nc.map(b=>{
      const r=pearson(colValues(ds,a.i).map(v=>isNum(v)?num(v):NaN),colValues(ds,b.i).map(v=>isNum(v)?num(v):NaN));
      const cls=r==null?"":r>0.3?"heat-pos":r<-0.3?"heat-neg":"";
      return '<td class="'+cls+'">'+fmt(r,3)+"</td>"}).join("")+"</tr>").join("")+"</tbody>";
}
function renderSelects(){
  const ds=active();
  ["cleanCol","pivotRow","chartX","outCol"].forEach(id=>fillSelect($(id),colOptions(ds),true));
  fillSelect($("pivotCol"),colOptions(ds,true),true);
  ["pivotVal","chartY","regX","regY"].forEach(id=>fillSelect($(id),colOptions(ds),true));
  const dsOpts=datasets.map(d=>({v:d.id,label:d.name}));
  fillSelect($("joinA"),dsOpts,true);fillSelect($("joinB"),dsOpts,true);
  if(ds&&datasets.length>1&&$("joinB").value===$("joinA").value)$("joinB").value=datasets.find(d=>d.id!==$("joinA").value).id;
  renderJoinKeys();
}
function renderJoinKeys(){
  const a=datasets.find(d=>d.id===$("joinA").value),b=datasets.find(d=>d.id===$("joinB").value);
  fillSelect($("joinKeyA"),colOptions(a),true);fillSelect($("joinKeyB"),colOptions(b),true);
}
const PANELS=["stats","clean","pivot","charts","analysis","join","export"];
let currentPanel="stats";
function renderPanelNav(){
  $("panelNav").innerHTML=PANELS.map((p,i)=>'<button type="button" data-panel="'+p+'" class="'+(p===currentPanel?"active":"")+'">'+esc(t("panels")[p])+" <kbd>Alt+"+(i+1)+"</kbd></button>").join("");
  document.querySelectorAll("[data-panel]").forEach(b=>b.onclick=()=>showPanel(b.dataset.panel));
}
function showPanel(p){currentPanel=p;PANELS.forEach(x=>$("panel-"+x).classList.toggle("hidden",x!==p));renderPanelNav();
  if(p==="analysis")renderCorr()}
function renderAll(){renderTabs();renderPreview();renderStats();renderSelects();renderPanelNav();if(currentPanel==="analysis")renderCorr()}
function mutate(fn,msg){const ds=active();if(!ds)return;snapshot();const n=fn(ds);persist();renderAll();if(msg)$("cleanMsg").textContent=msg+(n!=null?" ("+n+")":"")}
document.querySelectorAll("[data-clean]").forEach(b=>b.onclick=()=>{
  const kind=b.dataset.clean;
  if(kind==="dedupe")mutate(ds=>{const seen=new Set(),before=ds.rows.length;ds.rows=ds.rows.filter(r=>{const k=r.join("\u0001");if(seen.has(k))return false;seen.add(k);return true});return before-ds.rows.length},"✓");
  if(kind==="trim")mutate(ds=>{let n=0;ds.rows=ds.rows.map(r=>r.map(v=>{const x=String(v).trim();if(x!==v)n++;return x}));return n},"✓");
  if(kind==="emptyRows")mutate(ds=>{const before=ds.rows.length;ds.rows=ds.rows.filter(r=>r.some(v=>String(v).trim()!==""));return before-ds.rows.length},"✓");
  if(kind==="emptyCols")mutate(ds=>{const keep=ds.cols.map((c,i)=>colValues(ds,i).some(v=>String(v).trim()!==""));
    const removed=keep.filter(k=>!k).length;ds.cols=ds.cols.filter((c,i)=>keep[i]);ds.rows=ds.rows.map(r=>r.filter((v,i)=>keep[i]));return removed},"✓");
});
$("fillMode").onchange=()=>$("fillCustom").classList.toggle("hidden",$("fillMode").value!=="custom");
$("fillBtn").onclick=()=>{const i=+$("cleanCol").value,mode=$("fillMode").value;
  mutate(ds=>{const s=statsFor(ds,i);let fill="";
    if(mode==="mean")fill=s.mean!=null?String(Math.round(s.mean*100)/100):"";
    else if(mode==="median")fill=s.median!=null?String(s.median):"";
    else if(mode==="mode")fill=s.top.length?s.top[0][0]:"";
    else if(mode==="zero")fill="0";else fill=$("fillCustom").value;
    let n=0;ds.rows.forEach(r=>{if(String(r[i]).trim()===""){r[i]=fill;n++}});return n},"✓")};
document.querySelectorAll("[data-case]").forEach(b=>b.onclick=()=>{const i=+$("cleanCol").value,kind=b.dataset.case;
  mutate(ds=>{let n=0;ds.rows.forEach(r=>{const v=String(r[i]);
    r[i]=kind==="upper"?v.toUpperCase():kind==="lower"?v.toLowerCase():v.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
    if(r[i]!==v)n++});return n},"✓")});
$("convertBtn").onclick=()=>{const i=+$("cleanCol").value,kind=$("convertType").value;
  mutate(ds=>{let n=0;ds.rows.forEach(r=>{const v=String(r[i]).trim();if(!v)return;
    if(kind==="number"&&isNum(v)){r[i]=String(num(v));n++}
    else if(kind==="date"&&!isNaN(Date.parse(v))){r[i]=new Date(v).toISOString().slice(0,10);n++}
    else if(kind==="text"){r[i]=v;n++}});return n},"✓")};
function evalFormula(expr,ds,row){
  const fnNames={ROUND:"Math.round",ABS:"Math.abs",SQRT:"Math.sqrt",POW:"Math.pow",MIN:"Math.min",MAX:"Math.max",FLOOR:"Math.floor",CEIL:"Math.ceil",LEN:"__len",UPPER:"__upper",LOWER:"__lower",IF:"__if"};
  let code=expr.replace(/\[([^\]]+)\]/g,(m,name)=>{
    const i=ds.cols.indexOf(name.trim());if(i<0)throw new Error("Unknown column: "+name);
    return "__v("+i+")"});
  Object.keys(fnNames).forEach(k=>{code=code.replace(new RegExp("\\b"+k+"\\s*\\(","g"),fnNames[k]+"(")});
  if(/[^0-9a-zA-Z_+\-*/%().,<>=!&|?:\s"']/.test(code))throw new Error("Unsupported characters in formula");
  if(/\b(window|document|fetch|eval|Function|constructor|prototype|__proto__|globalThis|localStorage)\b/.test(code))throw new Error("Forbidden term in formula");
  const __v=i=>{const v=row[i];return isNum(v)?num(v):v};
  const __len=s=>String(s).length,__upper=s=>String(s).toUpperCase(),__lower=s=>String(s).toLowerCase(),__if=(c,a,b)=>c?a:b;
  const fn=new Function("__v","__len","__upper","__lower","__if","Math","return ("+code+")");
  return fn(__v,__len,__upper,__lower,__if,Math);
}
$("formulaBtn").onclick=()=>{const ds=active();if(!ds)return;
  const name=$("formulaName").value.trim(),expr=$("formulaExpr").value.trim();
  if(!name||!expr){$("formulaMsg").textContent="—";return}
  if(ds.cols.includes(name)){$("formulaMsg").textContent="Column already exists";return}
  try{
    const vals=ds.rows.map(r=>{try{const v=evalFormula(expr,ds,r);return v==null||(typeof v==="number"&&!isFinite(v))?"":String(typeof v==="number"?Math.round(v*1e6)/1e6:v)}catch(e){return ""}});
    snapshot();ds.cols.push(name);ds.rows.forEach((r,i)=>r.push(vals[i]));
    persist();renderAll();$("formulaMsg").textContent="✓ "+name;
  }catch(e){$("formulaMsg").textContent=e.message}};
function aggregate(vals,agg){
  if(agg==="count")return vals.length;
  const ns=vals.filter(isNum).map(num);if(!ns.length)return "";
  if(agg==="sum")return ns.reduce((a,b)=>a+b,0);
  if(agg==="mean")return ns.reduce((a,b)=>a+b,0)/ns.length;
  if(agg==="min")return Math.min(...ns);
  if(agg==="max")return Math.max(...ns);
  return "";
}
$("pivotBtn").onclick=()=>{const ds=active();if(!ds)return;
  const ri=+$("pivotRow").value,ci=$("pivotCol").value===""?null:+$("pivotCol").value,vi=+$("pivotVal").value,agg=$("pivotAgg").value;
  const rowKeys=[...new Set(ds.rows.map(r=>r[ri]))].sort();
  const colKeys=ci==null?[""]: [...new Set(ds.rows.map(r=>r[ci]))].sort();
  const cols=[ds.cols[ri]].concat(ci==null?[agg+" "+ds.cols[vi]]:colKeys);
  const rows=rowKeys.map(rk=>[rk].concat(colKeys.map(ck=>{
    const vals=ds.rows.filter(r=>r[ri]===rk&&(ci==null||r[ci]===ck)).map(r=>r[vi]);
    const v=aggregate(vals,agg);return v===""?"":String(Math.round(v*100)/100)})));
  pivotResult={cols,rows};
  $("pivotTable").innerHTML="<thead><tr>"+cols.map(c=>"<th>"+esc(c)+"</th>").join("")+"</tr></thead><tbody>"+
    rows.map(r=>"<tr>"+r.map((v,i)=>i===0?"<th>"+esc(v)+"</th>":"<td>"+esc(v)+"</td>").join("")+"</tr>").join("")+"</tbody>";
  $("pivotSave").disabled=false};
$("pivotSave").onclick=()=>{if(!pivotResult)return;const ds=active();
  addDataset({id:uid(),name:(ds?ds.name:"Pivot")+" · Pivot",cols:pivotResult.cols,rows:pivotResult.rows})};
const PALETTE=["#b98a2f","#16161a","#1a7f4b","#2563eb","#b91c1c","#7c3aed","#0e7490","#b45309","#4d7c0f","#be185d"];
function chartSetup(cv){const ctx=cv.getContext("2d");ctx.clearRect(0,0,cv.width,cv.height);
  const dark=matchMedia("(prefers-color-scheme: dark)").matches;
  ctx.fillStyle=dark?"#1b1b1e":"#ffffff";ctx.fillRect(0,0,cv.width,cv.height);
  ctx.strokeStyle=dark?"#3a3a40":"#d8d2c4";ctx.fillStyle=dark?"#f2f0ea":"#16161a";ctx.font="15px 'DM Sans',sans-serif";return ctx}
function axes(ctx,cv,xLabel,yLabel){const L=80,B=cv.height-70,T=40,R=cv.width-40;
  ctx.beginPath();ctx.moveTo(L,T);ctx.lineTo(L,B);ctx.lineTo(R,B);ctx.stroke();
  ctx.fillText(yLabel,12,T-12);ctx.fillText(xLabel,L,B+42);return {L,B,T,R,W:R-L,H:B-T}}
function drawChart(){
  const ds=active();if(!ds)return;
  const type=$("chartType").value,xi=+$("chartX").value,yi=+$("chartY").value,cv=$("chart"),ctx=chartSetup(cv);
  $("chartMsg").textContent="";
  if(type==="hist"||type==="box"){
    const ns=colValues(ds,xi).filter(isNum).map(num).sort((a,b)=>a-b);
    if(ns.length<2){$("chartMsg").textContent=t("noNumeric");return}
    const a=axes(ctx,cv,ds.cols[xi],type==="hist"?"count":"");
    if(type==="hist"){
      const bins=Math.min(15,Math.max(5,Math.round(Math.sqrt(ns.length)))),min=ns[0],max=ns[ns.length-1],w=(max-min)/bins||1;
      const counts=Array(bins).fill(0);ns.forEach(v=>counts[Math.min(bins-1,Math.floor((v-min)/w))]++);
      const mc=Math.max(...counts);
      counts.forEach((c,i)=>{const bw=a.W/bins;ctx.fillStyle=PALETTE[0];
        ctx.fillRect(a.L+i*bw+2,a.B-(c/mc)*a.H,bw-4,(c/mc)*a.H);
        ctx.fillStyle=ctx.strokeStyle;ctx.fillText(fmt(min+i*w,1),a.L+i*bw,a.B+20);ctx.fillText(c,a.L+i*bw+4,a.B-(c/mc)*a.H-6)});
    }else{
      const q1=quantile(ns,.25),med=quantile(ns,.5),q3=quantile(ns,.75),min=ns[0],max=ns[ns.length-1];
      const X=v=>a.L+((v-min)/((max-min)||1))*a.W,cy=a.T+a.H/2;
      ctx.fillStyle=PALETTE[0]+"55";ctx.fillRect(X(q1),cy-70,X(q3)-X(q1),140);
      ctx.strokeRect(X(q1),cy-70,X(q3)-X(q1),140);
      ctx.beginPath();ctx.moveTo(X(med),cy-70);ctx.lineTo(X(med),cy+70);
      ctx.moveTo(X(min),cy);ctx.lineTo(X(q1),cy);ctx.moveTo(X(q3),cy);ctx.lineTo(X(max),cy);ctx.stroke();
      [[min,"min"],[q1,"Q1"],[med,"median"],[q3,"Q3"],[max,"max"]].forEach(p=>ctx.fillText(p[1]+" "+fmt(p[0],1),X(p[0])-24,cy+100));
    }
    return;
  }
  if(type==="scatter"){
    const pairs=ds.rows.filter(r=>isNum(r[xi])&&isNum(r[yi])).map(r=>[num(r[xi]),num(r[yi])]);
    if(pairs.length<2){$("chartMsg").textContent=t("noNumeric");return}
    const a=axes(ctx,cv,ds.cols[xi],ds.cols[yi]);
    const xs=pairs.map(p=>p[0]),ys=pairs.map(p=>p[1]);
    const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
    ctx.fillStyle=PALETTE[0];
    pairs.forEach(p=>{ctx.beginPath();ctx.arc(a.L+((p[0]-x0)/((x1-x0)||1))*a.W,a.B-((p[1]-y0)/((y1-y0)||1))*a.H,5,0,7);ctx.fill()});
    const r=pearson(xs,ys);$("chartMsg").textContent="Pearson r = "+fmt(r,3)+" · n = "+pairs.length;
    return;
  }
  const groups={};
  ds.rows.forEach(r=>{const k=String(r[xi]);(groups[k]=groups[k]||[]).push(r[yi])});
  let entries=Object.entries(groups).map(([k,vals])=>[k,aggregate(vals,"mean")]).filter(e=>e[1]!=="");
  if(!entries.length)entries=Object.entries(groups).map(([k,vals])=>[k,vals.length]);
  entries=entries.slice(0,24);
  if(type==="pie"){
    const total=entries.reduce((s,e)=>s+Math.abs(e[1]),0)||1;let ang=-Math.PI/2;
    const cx=cv.width/2-140,cy=cv.height/2,rad=Math.min(cv.width,cv.height)/2-70;
    entries.forEach((e,i)=>{const sweep=Math.abs(e[1])/total*Math.PI*2;
      ctx.fillStyle=PALETTE[i%PALETTE.length];ctx.beginPath();ctx.moveTo(cx,cy);
      ctx.arc(cx,cy,rad,ang,ang+sweep);ctx.closePath();ctx.fill();ang+=sweep;
      ctx.fillRect(cx+rad+40,60+i*26,14,14);ctx.fillStyle=ctx.strokeStyle;
      ctx.fillText(e[0]+" · "+fmt(Math.abs(e[1])/total*100,1)+"%",cx+rad+62,72+i*26)});
    return;
  }
  const a=axes(ctx,cv,ds.cols[xi],"mean "+ds.cols[yi]);
  const maxV=Math.max(...entries.map(e=>e[1]),0),minV=Math.min(...entries.map(e=>e[1]),0);
  const Y=v=>a.B-((v-minV)/((maxV-minV)||1))*a.H;
  if(type==="bar"){
    const bw=a.W/entries.length;
    entries.forEach((e,i)=>{ctx.fillStyle=PALETTE[i%PALETTE.length];
      ctx.fillRect(a.L+i*bw+4,Math.min(Y(e[1]),Y(0)),bw-8,Math.abs(Y(0)-Y(e[1]))||2);
      ctx.fillStyle=ctx.strokeStyle;ctx.save();ctx.translate(a.L+i*bw+bw/2,a.B+14);ctx.rotate(-0.5);
      ctx.textAlign="right";ctx.fillText(String(e[0]).slice(0,18),0,0);ctx.restore();
      ctx.fillText(fmt(e[1],1),a.L+i*bw+4,Y(e[1])-6)});
  }else{
    ctx.strokeStyle=PALETTE[0];ctx.lineWidth=3;ctx.beginPath();
    entries.forEach((e,i)=>{const x=a.L+(entries.length===1?a.W/2:i/(entries.length-1)*a.W);
      i?ctx.lineTo(x,Y(e[1])):ctx.moveTo(x,Y(e[1]))});
    ctx.stroke();ctx.lineWidth=1;ctx.fillStyle=PALETTE[0];
    entries.forEach((e,i)=>{const x=a.L+(entries.length===1?a.W/2:i/(entries.length-1)*a.W);
      ctx.beginPath();ctx.arc(x,Y(e[1]),5,0,7);ctx.fill();
      ctx.fillStyle=ctx.strokeStyle;ctx.fillText(String(e[0]).slice(0,12),x-20,a.B+22);ctx.fillStyle=PALETTE[0]});
  }
}
$("chartBtn").onclick=drawChart;
$("chartPng").onclick=()=>{const a=document.createElement("a");a.href=$("chart").toDataURL("image/png");a.download="datalens-chart.png";a.click()};
$("regBtn").onclick=()=>{const ds=active();if(!ds)return;
  const xi=+$("regX").value,yi=+$("regY").value;
  regModel=regression(ds,xi,yi);
  if(!regModel){$("regOut").textContent=t("noNumeric");return}
  $("regOut").textContent=ds.cols[yi]+" = "+fmt(regModel.slope,4)+" × "+ds.cols[xi]+" + "+fmt(regModel.intercept,4)+
    " · R² = "+fmt(regModel.r2,4)+" · r = "+fmt(regModel.r,4)+" · n = "+regModel.pairs.length;
  const cv=$("regChart"),ctx=chartSetup(cv),a=axes(ctx,cv,ds.cols[xi],ds.cols[yi]);
  const xs=regModel.pairs.map(p=>p[0]),ys=regModel.pairs.map(p=>p[1]);
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const X=v=>a.L+((v-x0)/((x1-x0)||1))*a.W,Y=v=>a.B-((v-y0)/((y1-y0)||1))*a.H;
  ctx.fillStyle=PALETTE[0];
  regModel.pairs.forEach(p=>{ctx.beginPath();ctx.arc(X(p[0]),Y(p[1]),5,0,7);ctx.fill()});
  ctx.strokeStyle=PALETTE[4];ctx.lineWidth=3;ctx.beginPath();
  ctx.moveTo(X(x0),Y(regModel.slope*x0+regModel.intercept));
  ctx.lineTo(X(x1),Y(regModel.slope*x1+regModel.intercept));ctx.stroke();ctx.lineWidth=1;
  updatePrediction()};
function updatePrediction(){if(!regModel)return;const v=parseFloat($("regPredictX").value);
  $("regPredictOut").textContent=isFinite(v)?"= "+fmt(regModel.slope*v+regModel.intercept,3):""}
$("regPredictX").oninput=updatePrediction;
$("outBtn").onclick=()=>{const ds=active();if(!ds)return;
  const i=+$("outCol").value,method=$("outMethod").value;
  const vals=ds.rows.map((r,ri)=>({ri,v:r[i]})).filter(x=>isNum(x.v)).map(x=>({ri:x.ri,v:num(x.v)}));
  const sorted=vals.map(x=>x.v).sort((a,b)=>a-b);
  let lo,hi,label;
  if(method==="iqr"){const q1=quantile(sorted,.25),q3=quantile(sorted,.75),iqr=q3-q1;lo=q1-1.5*iqr;hi=q3+1.5*iqr;label="["+fmt(lo)+", "+fmt(hi)+"]"}
  else{const mean=sorted.reduce((a,b)=>a+b,0)/sorted.length;
    const sd=Math.sqrt(sorted.reduce((a,b)=>a+(b-mean)**2,0)/Math.max(1,sorted.length-1));
    lo=mean-3*sd;hi=mean+3*sd;label="mean "+fmt(mean)+" ± 3σ ("+fmt(sd)+")"}
  outlierRows=vals.filter(x=>x.v<lo||x.v>hi).map(x=>x.ri);
  $("outTable").innerHTML="<thead><tr><th>#</th>"+ds.cols.map(c=>"<th>"+esc(c)+"</th>").join("")+"</tr></thead><tbody>"+
    (outlierRows.length?outlierRows.map(ri=>"<tr><td>"+(ri+1)+"</td>"+ds.rows[ri].map(v=>"<td>"+esc(v)+"</td>").join("")+"</tr>").join("")
      :"<tr><td colspan='"+(ds.cols.length+1)+"' class='muted'>"+esc(label)+" — 0</td></tr>")+"</tbody>";
  $("outRemove").disabled=!outlierRows.length};
$("outRemove").onclick=()=>{const drop=new Set(outlierRows);
  mutate(ds=>{const before=ds.rows.length;ds.rows=ds.rows.filter((r,i)=>!drop.has(i));return before-ds.rows.length},"✓");
  outlierRows=[];$("outRemove").disabled=true;$("outTable").innerHTML=""};
$("joinA").onchange=renderJoinKeys;$("joinB").onchange=renderJoinKeys;
$("joinBtn").onclick=()=>{
  const a=datasets.find(d=>d.id===$("joinA").value),b=datasets.find(d=>d.id===$("joinB").value);
  if(!a||!b||a===b){$("joinMsg").textContent=lang==="ar"?"اختر مجموعتين مختلفتين":"Choose two different datasets";return}
  const ka=+$("joinKeyA").value,kb=+$("joinKeyB").value,type=$("joinType").value;
  const index={};b.rows.forEach(r=>{(index[r[kb]]=index[r[kb]]||[]).push(r)});
  const bCols=b.cols.map((c,i)=>i).filter(i=>i!==kb);
  const cols=a.cols.concat(bCols.map(i=>a.cols.includes(b.cols[i])?b.cols[i]+"_2":b.cols[i]));
  const rows=[];
  a.rows.forEach(r=>{const matches=index[r[ka]]||[];
    if(matches.length)matches.forEach(m=>rows.push(r.concat(bCols.map(i=>m[i]))));
    else if(type==="left")rows.push(r.concat(bCols.map(()=>"")))});
  addDataset({id:uid(),name:a.name+" ⋈ "+b.name,cols,rows});
  $("joinMsg").textContent="✓ "+rows.length+" "+t("rowsWord")};
function toCSV(ds){const q=v=>/[",\n]/.test(String(v))?'"'+String(v).replace(/"/g,'""')+'"':String(v);
  return [ds.cols.map(q).join(",")].concat(ds.rows.map(r=>r.map(q).join(","))).join("\n")}
function reportMd(ds){
  const ql=quality(ds);
  let md="# DataLens Studio report — "+ds.name+"\n\n"+ds.rows.length+" rows · "+ds.cols.length+" columns · Quality score: "+ql.score+"/100\n\n## Quality audit\n"+
    ql.issues.map(i=>"- "+i).join("\n")+"\n\n## Column statistics\n\n| Column | Type | Count | Missing | Unique | Mean | Median | SD | Min | Max |\n|---|---|---|---|---|---|---|---|---|---|\n"+
    ds.cols.map((c,i)=>{const s=statsFor(ds,i);
      return "| "+s.name+" | "+s.type+" | "+s.count+" | "+s.missing+" | "+s.unique+" | "+fmt(s.mean)+" | "+fmt(s.median)+" | "+fmt(s.sd)+" | "+fmt(s.min)+" | "+fmt(s.max)+" |"}).join("\n");
  const nc=numericCols(ds);
  if(nc.length>1){md+="\n\n## Correlations (Pearson)\n\n| | "+nc.map(x=>x.c).join(" | ")+" |\n|---|"+nc.map(()=>"---").join("|")+"|\n"+
    nc.map(a=>"| "+a.c+" | "+nc.map(b=>fmt(pearson(colValues(ds,a.i).map(v=>isNum(v)?num(v):NaN),colValues(ds,b.i).map(v=>isNum(v)?num(v):NaN)),3)).join(" | ")+" |").join("\n")}
  return md+"\n\nGenerated by DataLens Studio · BY MOHAMAD Z · https://2mzya.github.io/\n";
}
function reportHtml(ds){
  const md=reportMd(ds);
  const body=md.split("\n").map(line=>{
    if(line.startsWith("# "))return "<h1>"+esc(line.slice(2))+"</h1>";
    if(line.startsWith("## "))return "<h2>"+esc(line.slice(3))+"</h2>";
    if(line.startsWith("- "))return "<p>• "+esc(line.slice(2))+"</p>";
    if(line.startsWith("|")){if(/^\|[\s|:-]+\|$/.test(line))return "";
      const cells=line.split("|").slice(1,-1).map(c=>"<td>"+esc(c.trim())+"</td>").join("");
      return "<table><tr>"+cells+"</tr></table>"}
    return line.trim()?"<p>"+esc(line)+"</p>":""}).join("\n");
  return "<!DOCTYPE html>\n<html lang=\""+lang+"\"><head><meta charset=\"UTF-8\"><title>"+esc(ds.name)+" — DataLens Studio</title>"+
    "<style>body{font-family:system-ui,sans-serif;max-width:900px;margin:2rem auto;padding:0 1rem;line-height:1.6;color:#16161a}table{border-collapse:collapse;width:100%}td{border:1px solid #e8e4da;padding:.4rem .6rem}h1{letter-spacing:-.02em}</style></head><body>"+
    body+"<footer><p>BY MOHAMAD Z · https://2mzya.github.io/</p></footer></body></html>";
}
function download(name,content,type){const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function exportAs(kind){const ds=active();if(!ds)return;
  const base=ds.name.replace(/[^\w-]+/g,"-").toLowerCase()||"dataset";
  if(kind==="csv")download(base+".csv",toCSV(ds),"text/csv");
  else if(kind==="json")download(base+".json",JSON.stringify(ds.rows.map(r=>Object.fromEntries(ds.cols.map((c,i)=>[c,isNum(r[i])?num(r[i]):r[i]]))),null,2),"application/json");
  else if(kind==="md")download(base+"-report.md",reportMd(ds),"text/markdown");
  else if(kind==="html")download(base+"-report.html",reportHtml(ds),"text/html")}
document.querySelectorAll("[data-export]").forEach(b=>b.onclick=()=>exportAs(b.dataset.export));
$("copyMd").onclick=async()=>{const ds=active();if(!ds)return;
  try{await navigator.clipboard.writeText(reportMd(ds));$("copyMd").textContent="✓"}catch(e){}};
function importText(name,text){
  try{const ds=parseAny(name||"Dataset "+(datasets.length+1),text);addDataset(ds);
    $("importMsg").textContent="✓ "+ds.name+" · "+ds.rows.length+" "+t("rowsWord");
    $("workspaceCard").scrollIntoView({behavior:"smooth"})}
  catch(e){$("importMsg").textContent="✗ "+e.message}}
function importFiles(files){
  [...files].forEach(f=>{const reader=new FileReader();
    reader.onload=()=>importText(f.name.replace(/\.[^.]+$/,""),String(reader.result));
    reader.readAsText(f)})}
$("drop").onclick=()=>$("fileInput").click();
$("drop").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();$("fileInput").click()}};
$("fileInput").onchange=e=>importFiles(e.target.files);
["dragover","dragenter"].forEach(ev=>$("drop").addEventListener(ev,e=>{e.preventDefault();$("drop").classList.add("drag")}));
["dragleave","drop"].forEach(ev=>$("drop").addEventListener(ev,e=>{e.preventDefault();$("drop").classList.remove("drag")}));
$("drop").addEventListener("drop",e=>importFiles(e.dataTransfer.files));
$("pasteBtn").onclick=()=>{if($("paste").value.trim())importText($("pasteName").value.trim(),$("paste").value)};
$("heroSample").onclick=()=>{addDataset(sampleSales());$("workspaceCard").scrollIntoView({behavior:"smooth"})};
$("heroImport").onclick=()=>$("importCard").scrollIntoView({behavior:"smooth"});
$("rowSearch").oninput=renderPreview;
$("dupBtn").onclick=()=>{const ds=active();if(ds)addDataset({id:uid(),name:ds.name+" (copy)",cols:ds.cols.slice(),rows:ds.rows.map(r=>r.slice())})};
$("renameBtn").onclick=()=>{const ds=active();if(!ds)return;
  const name=prompt(t("rename"),ds.name);if(name&&name.trim()){ds.name=name.trim();persist();renderAll()}};
$("delBtn").onclick=()=>{const ds=active();if(!ds)return;
  datasets=datasets.filter(d=>d.id!==ds.id);activeId=datasets.length?datasets[datasets.length-1].id:null;
  undoStack=[];persist();renderAll()};
function undo(){const prev=undoStack.pop();if(!prev)return;
  const restored=JSON.parse(prev),i=datasets.findIndex(d=>d.id===restored.id);
  if(i>=0)datasets[i]=restored;activeId=restored.id;persist();renderAll()}
$("undoBtn").onclick=undo;
function applyLang(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n)});
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{el.placeholder=t(el.dataset.i18nPh)});
  $("langBtn").textContent=lang==="ar"?"English":"العربية";
  localStorage.setItem("dl-lang",lang);
  renderSamples();renderAll();
}
$("langBtn").onclick=()=>{lang=lang==="ar"?"en":"ar";applyLang()};
$("helpClose").onclick=()=>$("help").classList.add("hidden");
$("help").addEventListener("click",e=>{if(e.target.id==="help")$("help").classList.add("hidden")});
document.addEventListener("keydown",e=>{
  const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="o"){e.preventDefault();$("fileInput").click()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="s"){e.preventDefault();exportAs("csv")}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&!typing){e.preventDefault();undo()}
  else if(e.altKey&&/^[1-7]$/.test(e.key)){e.preventDefault();showPanel(PANELS[+e.key-1]);
    $("panel-"+currentPanel).scrollIntoView({behavior:"smooth"})}
  else if(e.key==="?"&&!typing)$("help").classList.toggle("hidden");
  else if(e.key==="Escape")$("help").classList.add("hidden");
});
restore();
applyLang();
showPanel("stats");
