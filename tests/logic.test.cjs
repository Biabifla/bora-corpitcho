const assert = require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const path=require('node:path');
const nodes={}, docEvents={}, winEvents={};let focused=null,scrolled=null;
function mock(selector){return nodes[selector] ||= {name:'',id:selector.slice(1),innerHTML:'',events:{},hidden:false,textContent:'',value:'',attrs:{},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]??null},removeAttribute(k){delete this.attrs[k]},insertAdjacentElement(where,n){this.hint=n},focus(){focused=selector},scrollIntoView(){scrolled=selector},classList:{toggle(){},add(){},remove(){}},addEventListener(type,fn){this.events[type]=fn},insertAdjacentHTML(){},closest(){return null},querySelector(){return null},querySelectorAll(){return []},open:false,close(){this.open=false},showModal(){this.open=true}}}
const mem={};const ctx=vm.createContext({
  document:{querySelector:mock,body:mock('body'),createElement(){return {textContent:'',setAttribute(){},remove(){this.removed=true}}},addEventListener(type,fn){docEvents[type]=fn}},
  window:{addEventListener(type,fn){winEvents[type]=fn},scrollTo(){}}, location:{protocol:'file:',hash:''},
  navigator:{},localStorage:{getItem:k=>mem[k]??null,setItem:(k,v)=>{mem[k]=v}},
  console,confirm:()=>true,clearInterval(){},clearTimeout(){},setInterval(){},setTimeout(){},
  FormData:class {constructor(f){this.data=f?.data||{}} [Symbol.iterator](){return Object.entries(this.data)[Symbol.iterator]()}},
  crypto:{randomUUID:()=>Math.random().toString(36)}
});
// Em um script clássico do navegador, window.top é uma propriedade
// não configurável. A versão 0.1.0 declarava function top() globalmente.
vm.runInContext("Object.defineProperty(globalThis, 'top', {get(){return globalThis}, configurable:false});",ctx);
assert.throws(()=>vm.runInContext("function top(){}",ctx),{name:'SyntaxError'});
const source=fs.readFileSync(process.env.APP_JS||path.join(__dirname,'../app.js'),'utf8');
// A execução do código original, sem nenhuma modificação de teste, deve iniciar.
vm.runInContext(source,ctx);
assert.match(nodes['#app'].innerHTML,/Ei, estrela!/);
assert.equal(vm.runInContext("top===globalThis",ctx),true);
assert.equal(vm.runInContext("typeof globalThis.subHeader",ctx),'undefined');
// Os testes de lógica precisam de acesso ao escopo privado. Este gancho
// existe somente em memória no teste, não no aplicativo distribuído.
const instrumented=source.replace(/\}\)\(\);\s*$/, 'globalThis.__testEval = (expression) => eval(expression);\n})();');
assert.notEqual(instrumented,source);
vm.runInContext(instrumented,ctx);
const run=s=>ctx.__testEval(s);
assert.match(nodes['#app'].innerHTML,/Ei, estrela!/);
assert.equal(run("sleepMinutes('23:15','07:00')"),465);
assert.equal(run("sleepMinutes('12:00','12:00')"),0);
assert.equal(run("addDays('2026-12-31',1)"),'2027-01-01');
assert.equal(run("ml(1550)"),'1,55 L');
assert.equal(run("mins(465)"),'7h45');
assert.equal(run("esc('<script>')"),'&lt;script&gt;');
assert.equal(run("validState({version:0,records:[]})"),false);
run("state.profile={name:'Estrela Teste',height:'170',weight:'65',adult:true,avatar:4,waterGoal:'2000'};render()");
assert.match(nodes['#app'].innerHTML,/Oi, Estrela Teste!/);
assert.match(nodes['#app'].innerHTML,/Túnel do Tempo/);
assert.match(nodes['#app'].innerHTML,/Hoje<\/button>/);
assert.equal(run("avGrid(4).match(/data-avatar=/g).length"),8);
// Regression: a named control can shadow form.id. Dispatch the same listener
// invoked by clicking a submit button; deliberately simulate the shadowed id.
function form(type,data){
  const controls=Object.fromEntries(Object.entries(data).map(([key,value])=>[key,{name:key,_value:String(value),attrs:{},validity:{valid:true},dataset:{},get value(){return this._value},set value(v){this._value=String(v)},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]??null},removeAttribute(k){delete this.attrs[k]},insertAdjacentElement(where,node){this.hint=node},focus(){focused=key},scrollIntoView(){scrolled=key},classList:{add(){},remove(){}}}]));
  const f={id:{value:''},getAttribute(name){return name==='id'?'record-form':null;},dataset:{type},
    elements:{namedItem(name){return controls[name]||null}},controls,querySelectorAll(selector){return selector==='[data-water]'?[]:Object.values(controls)},
    get data(){return Object.fromEntries(Object.entries(controls).map(([name,control])=>[name,control.value]))}};
  for(const c of Object.values(controls)){c.form=f;c.closest=()=>null}
  return f;
}
function emitSubmit(target){
  mock('#sheet').open=true;
  let prevented=false;
  mock('#sheet').events.submit({target,preventDefault(){prevented=true}});
  assert.equal(prevented,true);
}
const day=run('day');
let target=form('water',{date:day,time:'08:00',amount:'250',recordId:''});
nodes['#record-form']=target;
const chips=['150','250','500'].map(v=>({dataset:{water:v},attrs:{},setAttribute(k,val){this.attrs[k]=val}}));
target.querySelectorAll=()=>chips;
docEvents.click({target:{closest:()=>chips[2]}});
assert.equal(target.controls.amount.value,'500');
assert.equal(chips[2].attrs['aria-pressed'],'true');
assert.equal(chips[1].attrs['aria-pressed'],'false');
emitSubmit(target);
assert.equal(run("total('water')"),500);
assert.equal(mock('#sheet').open,false);
assert.match(mock('#toast').innerHTML,/Água registrada/);
assert.match(mock('#app').innerHTML,/500 mL/);
// Invalid values remain in the modal with visible feedback.
target=form('water',{date:day,time:'08:00',amount:'0',recordId:''});
nodes['#record-form']=target;
emitSubmit(target);
assert.equal(mock('#sheet').open,true);
assert.equal(mock('#record-error').hidden,true);
assert.equal(target.controls.amount.attrs['aria-invalid'],'true');
assert.match(target.controls.amount.hint.textContent,/quantidade válida/);
assert.equal(focused,'amount');
assert.equal(scrolled,'amount');
target.controls.amount.value='250';
run("correctField(getControl($('#record-form'),'amount'))");
assert.equal(target.controls.amount.attrs['aria-invalid'],undefined);
assert.equal(target.controls.amount.hint.removed,true);
assert.equal(run("total('water')"),500);
// Native validity should show both invalid fields, focus only the first, and not save.
target=form('water',{date:'',time:'08:00',amount:'0',recordId:''});nodes['#record-form']=target;
target.controls.date.validity={valid:false,valueMissing:true};target.controls.date.required=true;
target.controls.amount.validity={valid:false,rangeUnderflow:true};target.controls.amount.min='1';target.controls.amount.max='3000';
emitSubmit(target);
assert.equal(target.controls.date.attrs['aria-invalid'],'true');
assert.equal(target.controls.amount.attrs['aria-invalid'],'true');
assert.equal(focused,'date');
assert.equal(run("total('water')"),500);
target.controls.date.value=day;target.controls.date.validity={valid:true};
run("correctField(getControl($('#record-form'),'date'))");
assert.equal(target.controls.date.attrs['aria-invalid'],undefined);
assert.equal(target.controls.amount.attrs['aria-invalid'],'true');
// Search and choose individual foods. Assemble one meal with household portions.
function click(dataset){docEvents.click({target:{closest:()=>({dataset})},preventDefault(){}})}
function change(name,value){target.controls[name].value=value;docEvents.change({target:{name,value,dataset:{},closest:()=>target}})}
function input(name,value){const c=target.controls[name];c.value=value;c.closest=()=>target;docEvents.input({target:c})}
const makeMeal=(recordId='')=>form('meals',{date:day,time:'09:00',name:'',category:'Café da manhã',qty:'',unit:'g',gramsPerUnit:'',kcal:'',foodIndex:'',note:'',recordId});
target=makeMeal();nodes['#record-form']=target;
run("openRecord('meals')");
assert.match(run("foodMatches('cebola')[0].food[0]"),/^Cebola branca/);
assert.match(run("referenceRows('cebola')"),/BRC0018B/);
mock('#food-search').value='cebola';
docEvents.input({target:mock('#food-search')});
assert.match(mock('#food-results').innerHTML,/Cebola branca crua/);
assert.ok(mock('#food-results').innerHTML.indexOf('Cebola branca crua')<mock('#food-results').innerHTML.indexOf('Ovo mexido com legumes'));
click({action:'meal-add'});
assert.equal(mock('#food-search').attrs['aria-invalid'],'true');
assert.equal(focused,'#food-search');
assert.equal(run('mealDraft.length'),0);
// Saving with an unresolved search must not register anything or ignore the query.
emitSubmit(target);assert.equal(mock('#sheet').open,true);
mock('#food-search').value='receita da minha família';
docEvents.input({target:mock('#food-search')});
assert.match(mock('#food-results').innerHTML,/Usar “receita da minha família”/);
click({action:'food-custom'});
assert.equal(target.controls.name.value,'receita da minha família');
assert.equal(target.controls.kcal.value,'');
assert.equal(mock('#food-search').attrs['aria-invalid'],undefined);
assert.equal(focused,'qty');
click({action:'meal-cancel'});
click({action:'meal-add'});
assert.equal(target.controls.name.attrs['aria-invalid'],'true');
assert.equal(focused,'name');
docEvents.input({target:{id:'food-search',value:'banana',closest:()=>target}});
assert.match(mock('#food-results').innerHTML,/Banana-prata crua/);
assert.equal(mock('#food-results').hidden,false);
click({food:'0'});
assert.equal(target.controls.name.value,'Banana-prata crua');
assert.equal(target.controls.qty.value,'70');
assert.equal(target.controls.kcal.value,'69');
assert.equal(mock('#food-results').hidden,true);
assert.equal(mock('#food-selected').hidden,false);
click({action:'meal-add'});
assert.equal(run('mealDraft.length'),1);
assert.equal(mock('#meal-editor').hidden,true);
assert.equal(mock('#meal-items').hidden,true);
assert.equal(mock('#meal-list-toggle').hidden,true);
assert.match(mock('#meal-confirmation').innerHTML,/Alimento adicionado!/);
assert.match(mock('#meal-confirmation').innerHTML,/Banana-prata crua/);
assert.equal(mock('#meal-next').hidden,false);
assert.equal(focused,'#meal-next');
assert.equal(scrolled,'#meal-next');
assert.equal(target.controls.name.value,'');
click({action:'meal-next'});
assert.equal(mock('#meal-editor').hidden,false);
assert.equal(focused,'#food-search');
assert.equal(mock('#meal-next').hidden,true);
click({food:'6'});
assert.equal(target.controls.unit.value,'xícara(s)');
assert.equal(target.controls.gramsPerUnit.value,'160');
input('qty','2');
assert.equal(target.controls.kcal.value,'410');
input('gramsPerUnit','150');
assert.equal(target.controls.kcal.value,'384');
assert.match(mock('#food-hint').textContent,/300 g/);
click({action:'meal-add'});
assert.equal(run('mealDraft.length'),2);
assert.match(mock('#meal-total').textContent,/453 kcal/);
assert.equal(mock('#meal-items').hidden,true);
assert.match(mock('#meal-confirmation').innerHTML,/Arroz branco cozido/);
assert.doesNotMatch(mock('#meal-confirmation').innerHTML,/Banana-prata/);
assert.match(mock('#meal-list-toggle').innerHTML,/Ver mais 1 alimento/);
click({action:'meal-list-toggle'});
assert.equal(mock('#meal-items').hidden,false);
assert.equal(mock('#meal-list-toggle').attrs['aria-expanded'],'true');
assert.match(mock('#meal-items').innerHTML,/Banana-prata/);
assert.doesNotMatch(mock('#meal-items').innerHTML,/Arroz branco/);
click({action:'meal-list-toggle'});
assert.equal(mock('#meal-items').hidden,true);
click({action:'meal-next'});
const beef=String(run("foods.findIndex(x=>x[0].startsWith('Bife de patinho'))"));
click({food:beef});
assert.equal(target.controls.unit.value,'bife(s)');
assert.equal(target.controls.gramsPerUnit.value,'100');
input('qty','2');
assert.equal(target.controls.kcal.value,'438');
click({action:'meal-add'});
assert.equal(run('mealDraft.length'),3);
// Remove and undo only a food.
click({mealRemove:'2'});
assert.equal(run('mealDraft.length'),2);
click({action:'meal-restore'});
assert.equal(run('mealDraft.length'),3);
assert.match(mock('#meal-confirmation').innerHTML,/Alimento restaurado!/);
click({action:'meal-next'});
// A fourth item with no defined estimate must remain explicitly incomplete.
target.controls.name.value='Receita caseira';
target.controls.qty.value='1';target.controls.unit.value='porção(ões)';
emitSubmit(target);
assert.equal(run("total('meals')"),1);
assert.equal(run("records('meals')[0].kcal"),891);
assert.equal(run("records('meals')[0].items.length"),4);
assert.match(run("meals()"),/1 alimento\(s\) sem estimativa/);
assert.equal(run("records('meals')[0].items[1].gramsPerUnit"),150);
// Reopen same meal, edit an item, remove custom item; never duplicate.
const recordId=run("records('meals')[0].id");
target=makeMeal(recordId);nodes['#record-form']=target;
run("openRecord('meals',records('meals')[0])");
assert.equal(mock('#meal-items').hidden,true);
assert.equal(mock('#meal-editor').hidden,true);
click({action:'meal-list-toggle'});
click({mealEdit:'0'});
assert.equal(target.controls.name.value,'Banana-prata crua');
input('qty','100');
assert.equal(target.controls.kcal.value,'98');
click({action:'meal-add'});
assert.match(mock('#meal-confirmation').innerHTML,/Alteração confirmada!/);
click({action:'meal-list-toggle'});
click({mealRemove:'3'});
emitSubmit(target);
assert.equal(run("total('meals')"),1);
assert.equal(run("records('meals')[0].items.length"),3);
assert.equal(run("records('meals')[0].kcal"),920);
// Legacy single item record can still be opened and preserved.
assert.equal(run("mealItems({name:'Ovo antigo',qty:50,unit:'g',kcal:73,foodIndex:'3'})[0].kcal"),73);
assert.equal(run("validState({version:1,records:[{id:'old',type:'meals',date:day,name:'Arroz',qty:100,unit:'g',kcal:128}]})"),true);
assert.match(run("referenceRows('salada de frutas')"),/65/);
assert.ok(run("foods.length")>=85);
assert.match(run("referenceRows('bife')"),/219/);
assert.match(run("referenceRows('pão de forma branco')"),/256/);
run("openRecordList('water')");
assert.match(mock('#sheet').innerHTML,/data-delete/);
target=form('workouts',{date:day,time:'18:00',mode:'Musculação',minutes:'20',rhythm:'Brisa',note:'',energyMethod:'reference',matchMET:'on',recordId:''});
nodes['#record-form']=target;emitSubmit(target);
assert.equal(run("total('workouts')"),20);
assert.equal(run("records('workouts')[0].energy"),80);
target=form('sleep',{date:day,start:'23:00',end:'07:00',note:'',recordId:''});
nodes['#record-form']=target;emitSubmit(target);
assert.equal(run("total('sleep')"),480);
assert.equal(run("validState(state)"),true);
const persisted=JSON.parse(mem['bora-corpitcho-v1']);assert.equal(persisted.records.length,4);
assert.match(run("renderHistory()"),/Túnel do Tempo/);
assert.equal(run("renderHistory().match(/class=\"history-stat\"/g).length"),4);
assert.match(run("renderHistory()"),/data-history-view="chart"/);
assert.equal(run("historyDates('week','2026-12-20').join(',')"),'2026-12-14,2026-12-15,2026-12-16,2026-12-17,2026-12-18,2026-12-19,2026-12-20');
assert.equal(run("historyDates('month','2028-02-12').length"),29);
assert.equal(run("historyDates('month','2026-12-15').length"),31);
assert.equal(run("historyValue('water',recordsInDates([day])).value"),500);
assert.equal(run("historyValue('sleep',recordsInDates([day])).value"),480);
assert.equal(run("historyValue('meals',recordsInDates([day])).value"),920);
assert.equal(run("historyValue('water',[]).value"),null);
assert.equal(run("historyValue('meals',[{type:'meals',date:day,items:[{name:'x',kcal:null},{name:'y',kcal:50}]}]).missing"),1);
assert.equal(run("historyValue('meals',[{type:'meals',date:day,items:[{name:'x',kcal:null}]}]).value"),null);
assert.equal(run("historyValue('meals',[{type:'meals',date:day,items:[{name:'x',kcal:0}]}]).value"),0);
run("go('history')");
click({hist:'sleep'});assert.equal(run('historyView'),'chart');
assert.equal(run("renderHistory().match(/class=\"history-bar(?: selected)?\"/g).length"),7);
click({period:'day'});assert.equal(run("historyChartBins('day',[day]).length"),6);
assert.match(run("renderHistory()"),/00h–04h/);
assert.equal(run("historyDetail('workouts',{count:2,days:1})"),"2 sessões · 1 dia com registro");
assert.equal(run("blank().settings.sound"),true);
click({period:'month'});assert.match(run("renderHistory()"),/monthly-chart/);
click({historyView:'summary'});assert.match(run("renderHistory()"),/Nutrientes registrados/);
run("state.settings.energy=false");assert.doesNotMatch(run("renderHistory()"),/kcal/);
assert.equal(run("historyValue('meals',recordsInDates([day])).value"),1);
run("state.settings.energy=true;page='today'");
assert.ok(run("foods.length")>=119);
assert.match(run("referenceRows('sorvete')"),/Sem valor fixo/);
assert.match(run("referenceRows('torta de creme')"),/Sem valor fixo/);
assert.equal(run("energyReference({energyEligible:true,energySex:'F',age:30,height:165,weight:66,activity:'1'})"),Math.round((575.77-7.01*30+6.60*165+12.14*66)/50)*50);
assert.equal(run("energyReference({energyEligible:true,energySex:'F',age:30,height:'abc',weight:66,activity:'1'})"),null);
assert.equal(run("energyReference({})"),null);
assert.match(run("ideas()"),/Dia de festa/);
assert.match(run("ideas()"),/Whey/i);

assert.match(run("profile()"),/22,5 kg\/m²/);
assert.match(run("meals()"),/~920 kcal/);
run("undoAction()");
assert.equal(run("total('sleep')"),0);
const stored=JSON.parse(mem['bora-corpitcho-v1']);assert.equal(stored.records.length,3);
assert.match(run("workouts()"),/Brisa/);
assert.match(run("reference()"),/Aveia em flocos/);
assert.match(run("more()"),/Exportar backup JSON/);
// v0.1.4 — all six categories have distinct original retro SVG icons.
const icons=JSON.parse(run("JSON.stringify(Object.values(mealIcons).map(icon))"));
assert.equal(icons.length,6);assert.equal(new Set(icons).size,6);
assert.ok(icons.every(svg=>svg.includes('<svg')));
assert.match(run("subHeader('Base de alimentos')"),/class="back-arrow">←<\/span><span>Voltar<\/span>/);
// Field-specific errors in remaining forms, without storing invalid records.
const countBeforeValidation=run("state.records.length");
target=form('sleep',{date:day,start:'07:00',end:'07:00',note:'',recordId:''});
nodes['#record-form']=target;emitSubmit(target);
assert.equal(target.controls.end.attrs['aria-invalid'],'true');
assert.match(target.controls.end.hint.textContent,/precisam ser diferentes/);
assert.equal(focused,'end');
target.controls.end.value='08:00';run("correctField(getControl($('#record-form'),'end'))");
assert.equal(target.controls.end.attrs['aria-invalid'],undefined);
target=form('workouts',{date:day,time:'18:00',mode:'Musculação',minutes:'',rhythm:'Brisa',note:'',energyMethod:'none',recordId:''});
target.controls.minutes.validity={valid:false,valueMissing:true};target.controls.minutes.required=true;
nodes['#record-form']=target;emitSubmit(target);
assert.equal(target.controls.minutes.attrs['aria-invalid'],'true');
assert.equal(focused,'minutes');
assert.equal(run("state.records.length"),countBeforeValidation);
let profileForm=form('profile',{name:'  ',height:'165',weight:'66',avatar:'0'});
profileForm.getAttribute=name=>name==='id'?'profile-form':null;
mock('#app').events.submit({target:profileForm,preventDefault(){}});
assert.equal(profileForm.controls.name.attrs['aria-invalid'],'true');
assert.equal(focused,'name');
let onboardForm=form('onboard',{name:''});
onboardForm.getAttribute=name=>name==='id'?'onboard-form':null;
onboardForm.controls.name.required=true;onboardForm.controls.name.validity={valid:false,valueMissing:true};
mock('#app').events.submit({target:onboardForm,preventDefault(){}});
assert.equal(onboardForm.controls.name.attrs['aria-invalid'],'true');
assert.equal(focused,'name');
// New meals cap at 10, with six visible and four behind native details.
target=makeMeal();nodes['#record-form']=target;
run("openRecord('meals')");
for(let i=0;i<10;i++){if(i)click({action:'meal-next'});target.controls.name.value='Ingrediente '+(i+1);target.controls.qty.value='1';target.controls.kcal.value='25';click({action:'meal-add'});}
assert.equal(run('mealDraft.length'),10);
assert.match(mock('#meal-count').textContent,/10 \/ 10/);
assert.equal(mock('#meal-limit').hidden,false);
assert.equal(mock('#meal-next').hidden,true);
assert.equal(focused,'#meal-confirmation');
target.controls.name.value='Ingrediente extra';target.controls.qty.value='1';target.controls.kcal.value='25';
click({action:'meal-add'});
assert.equal(run('mealDraft.length'),10);
assert.match(mock('#record-error').textContent,/Limite de 10 alimentos/);
click({action:'meal-cancel'});
click({mealRemove:'9'});assert.equal(run('mealDraft.length'),9);
click({action:'meal-restore'});assert.equal(run('mealDraft.length'),10);
emitSubmit(target);
assert.equal(run("total('meals')"),2);
const preview=run("mealPreview(records('meals').find(r=>r.items.length===10))");
const [visible,hidden]=preview.split('<details');
assert.equal((visible.match(/class="entry-food"/g)||[]).length,6);
assert.match(hidden,/Expandir \(\+4\)/);
assert.match(hidden,/Recolher/);
assert.equal((hidden.match(/class="entry-food"/g)||[]).length,4);
assert.equal(run("records('meals').find(r=>r.items.length===10).kcal"),250);
assert.match(run("entryMeta(records('meals').find(r=>r.items.length===10))"),/250 kcal/);
assert.ok(!run("mealPreview(records('meals').find(r=>r.items.length===3))").includes('<details'));
assert.match(run("entries(records('meals'),true)"),/meal-type-icon/);
// Older long records must remain importable and editable without truncation.
run("globalThis.legacyLong={...records('meals').find(r=>r.items.length===10),id:'legacy-long',items:Array.from({length:12},(_,i)=>({name:'Legado '+i,qty:100,unit:'g',kcal:10,foodIndex:'',gramsPerUnit:null}))}");
assert.equal(run("validState({...state,records:[legacyLong]})"),true);
run("state.records.push(legacyLong)");
target=makeMeal('legacy-long');nodes['#record-form']=target;
run("openRecord('meals',legacyLong)");
assert.equal(run('mealDraft.length'),12);
assert.match(mock('#meal-limit').textContent,/preservado/);
click({mealEdit:'0'});input('qty','150');click({action:'meal-add'});
assert.equal(run('mealDraft.length'),12);
emitSubmit(target);assert.equal(run("state.records.find(r=>r.id==='legacy-long').items.length"),12);
assert.equal(run("state.records.find(r=>r.id==='legacy-long').items[0].qty"),150);
assert.match(run("mealPreview(state.records.find(r=>r.id==='legacy-long'))"),/Expandir \(\+6\)/);
// A legacy backup preserves ID, name, all meals and the original storage key.
assert.ok(run("validState(state)"));
assert.equal(run("KEY"),'bora-corpitcho-v1');
// Browser history contract: main navigation, secondary-page back/forward and fallback.
let entriesHistory=[{state:null,hash:''}],historyIndex=0;
ctx.history={
 get state(){return entriesHistory[historyIndex].state},
 pushState(state,title,hash){entriesHistory=entriesHistory.slice(0,historyIndex+1);entriesHistory.push({state,hash});historyIndex++;ctx.location.hash=hash},
 replaceState(state,title,hash){entriesHistory[historyIndex]={state,hash};ctx.location.hash=hash},
 back(){if(historyIndex>0){historyIndex--;ctx.location.hash=entriesHistory[historyIndex].hash;winEvents.popstate({state:this.state});}},
 forward(){if(historyIndex<entriesHistory.length-1){historyIndex++;ctx.location.hash=entriesHistory[historyIndex].hash;winEvents.popstate({state:this.state});}}
};
run("page='today';routeStack=[];historyReplace(page);go('meals');go('reference')");
assert.equal(ctx.location.hash,'#reference');
run("goBack()");
assert.equal(ctx.location.hash,'#meals');assert.equal(run("page"),'meals');
ctx.history.forward();assert.equal(run("page"),'reference');
ctx.history.back();assert.equal(run("page"),'meals');
run("go('more');go('reference');goBack()");assert.equal(run("page"),'more');
run("page='reference';routeStack=[];historyReplace(page);goBack()");assert.equal(run("page"),'today');

// Evolução: dados ausentes não viram zero, 4 dias válidos e médias independentes.
run(`globalThis.savedRecords=state.records; globalThis.weekStart=addDays(historyBounds('week',dateKey()).start,-7);
state.records=[];
for(let i=0;i<4;i++)state.records.push({id:'water-'+i,type:'water',date:addDays(weekStart,i),time:'10:00',amount:1000,approximate:i===0});
for(let i=0;i<4;i++)state.records.push({id:'meal-'+i,type:'meals',date:addDays(weekStart,i),time:'12:00',name:'Teste',kcal:100});
state.records.push({id:'unknown',type:'meals',date:addDays(weekStart,4),name:'Sem estimativa',kcal:null});`);
assert.equal(run("evolutionWeeks('water')[2].days"),4);
assert.equal(run("evolutionWeeks('water')[2].average"),1000);
assert.equal(run("evolutionWeeks('water')[2].eligible"),true);
assert.equal(run("evolutionWeeks('water')[2].estimated"),true);
assert.equal(run("evolutionWeeks('water')[0].average"),null);
assert.equal(run("evolutionWeeks('water')[0].eligible"),false);
assert.equal(run("evolutionWeeks('meals')[2].days"),4);
assert.equal(run("evolutionWeeks('meals')[2].recordedDays"),5);
assert.equal(run("evolutionWeeks('meals')[2].average"),100);
assert.equal(run("evolutionWeeks('meals')[2].missing"),1);
run("evolutionType='meals';state.settings.energy=true");
assert.match(run("renderEvolution()"),/Estimativa parcial/);
assert.match(run("renderEvolution()"),/Dados insuficientes/);
run("evolutionType='water'");assert.match(run("renderEvolution()"),/Inclui registro aproximado/);
run("state.records=savedRecords");
// Registro aproximado fica salvo, aparece na lista e pode ser removido ao editar.
target=form('water',{date:day,time:'10:00',amount:'100',recordId:'',approximate:'on'});nodes['#record-form']=target;emitSubmit(target);
assert.equal(run("records('water').find(r=>r.time==='10:00').approximate"),true);
assert.match(run("entries(records('water'))"),/Registro aproximado/);
const approxId=run("records('water').find(r=>r.time==='10:00').id");
target=form('water',{date:day,time:'10:00',amount:'100',recordId:approxId});nodes['#record-form']=target;emitSubmit(target);
assert.equal(run("records('water').find(r=>r.id==="+JSON.stringify(approxId)+").approximate"),false);
assert.equal(run("validState(JSON.parse(JSON.stringify(state)))"),true);

console.log('PASS: validação inline, destaque ARIA, foco no primeiro erro, busca direta e personalizada; confirmação verde, lista recolhida/expandida, abertura do próximo item e foco, edição, restauração, limite;  inicialização, clique de hidratação, busca, refeição com múltiplos alimentos, medidas multiplicáveis, cálculo, edição/remoção/desfazer de item, migração de registro antigo, submit dos quatro registros, edição sem duplicidade, feedback, persistência, sono, IMC, histórico e desfazer; seis ícones diferentes, resumo 6/10, limite, backup legado, navegação de ida e volta.');


 // v0.1.10 catalog: new entries appended, estimates editable, no record on suggestion.
 assert.equal(run("foods[0][0]"),'Banana-prata crua');
 assert.equal(run("foods[6][0]"),'Arroz branco cozido');
 assert.match(run("referenceRows('extrato de soja')"),/430/);
 assert.match(run("referenceRows('extrato de soja')"),/Rótulo de referência/);
 assert.match(run("referenceRows('farinha lactea')"),/Receita calculada/);
 assert.ok(run("ideaList.filter(x=>x.grams).every(x=>x.foods.every(n=>foods.some(f=>f[0]===n)))"));
 const mixIdea=run("ideaList.findIndex(x=>x.name==='Mingau Corpitcho')");
 assert.equal(run("ideaItems(ideaList["+mixIdea+"])[0].kcal"),208);
 assert.equal(run("ideaItems(ideaList["+mixIdea+"])[0].protein"),13.7);
 assert.match(run("ideas()"),/Mingau Corpitcho/);
 assert.match(run("workouts()"),/Inspirações de treino/);
 assert.equal(run("workoutIdeas.length"),6);
 assert.equal(run("metRefs.Caminhada.met"),3.8);
 const countBeforeIdeas=run("state.records.length");
 target=makeMeal();nodes['#record-form']=target;
 run("useIdea("+mixIdea+")");
 assert.equal(run("mealDraft[0].qty"),50);
 assert.equal(run("mealDraft[0].unit"),'g');
 assert.equal(run("mealDraft[1].qty"),70);
 assert.equal(run("state.records.length"),countBeforeIdeas);
 target=form('workouts',{date:day,time:'18:00',mode:'Musculação',minutes:'',rhythm:'Clássico',note:'',energyMethod:'none',recordId:''});nodes['#record-form']=target;
 run("useWorkoutIdea(0)");
 assert.equal(target.controls.mode.value,'Caminhada');
 assert.equal(target.controls.minutes.value,'15');
 assert.equal(run("state.records.length"),countBeforeIdeas);
 console.log('PASS: catálogo v0.1.10, porções, origem e treinos sem registro automático.');

 // Expanded catalog: rows are appended, no prior indices disturbed. All recipe references resolve.
 assert.equal(run("foods.length"),174);
 assert.equal(run("ideaList.length"),33);
 assert.ok(run("ideaList.every(x=>x.foods.length<=10&&x.foods.every(n=>foods.some(f=>f[0]===n)))"));
 assert.match(run("referenceRows('pullman')"),/antes de torrar/);
 assert.match(run("referenceRows('parafuso')"),/Macarrão/);
 assert.match(run("referenceRows('bacon')"),/690/);
 assert.match(run("referenceRows('chia')"),/486/);
 assert.match(run("ideas()"),/Filtrar por refeição/);
 run("ideaMeal='Jantar'");
 assert.match(run("ideas()"),/Sopa de legumes com frango/);
 assert.doesNotMatch(run("ideas()"),/Omelete de tomate com pão integral/);
 run("ideaMeal='Todas'");
 assert.match(run("ideaNutrition(ideaList.find(x=>x.name==='Crepioca de frango'))"),/parcial/);
 assert.equal(run("activityGroups.flatMap(x=>x[1]).length"),51);
 assert.match(run("modeOptions('Pular corda')"),/Pular corda/);
 assert.equal(run("workoutKcal('Caminhada lenta',60,20)"),59);
 assert.equal(run("workoutKcal('Pular corda',60,20)"),231);
 assert.equal(run("workoutKcal('Pular corda',-60,20)"),null);
 assert.equal(run("workoutKcal('Pular corda',60,0)"),null);
 assert.equal(run("workoutKcal('Outro',60,20)"),null);
 assert.equal(run("workoutKcal('Musculação',65,20)"),80);
 console.log('PASS: 52 alimentos, 27 novas ideias, categorias, 51 modalidades e cálculo MET.');

// Meal period follows the record's clock until the person chooses a category.
for(const [time,expected] of [['00:00','Ceia'],['04:59','Ceia'],['05:00','Café da manhã'],['09:59','Café da manhã'],['10:00','Lanche'],['11:30','Almoço'],['14:30','Lanche'],['18:00','Jantar'],['20:11','Jantar'],['22:00','Ceia'],['23:59','Ceia'],['25:00',null],['',null]]) {
 assert.equal(run('mealMomentFromTime('+JSON.stringify(time)+')'),expected);
}
target=makeMeal();nodes['#record-form']=target;
run("openRecord('meals')");
assert.equal(mock('#meal-add').hidden,false);
assert.equal(mock('#meal-save').className,'secondary wide');
target.controls.time.value='20:11';
input('time','20:11');
assert.equal(target.controls.category.value,'Jantar');
assert.match(mock('#meal-suggestions').innerHTML,/Macarrão/);
assert.match(mock('#meal-suggestions').innerHTML,/Frango/);
target.controls.category.value='Lanche';
target.controls.category.closest=()=>target;
docEvents.change({target:target.controls.category});
input('time','12:30');
assert.equal(target.controls.category.value,'Lanche');
assert.match(mock('#meal-suggestions').innerHTML,/Iogurte/);
const countBeforeUX=run('state.records.length');
click({food:'0'});
assert.equal(mock('#meal-suggestions').hidden,true);
click({action:'meal-add'});
assert.equal(mock('#meal-add').hidden,true);
assert.equal(mock('#meal-save').className,'primary wide');
assert.equal(run('state.records.length'),countBeforeUX);
click({action:'meal-next'});
assert.equal(mock('#meal-save').className,'secondary wide');
assert.equal(mock('#meal-add').hidden,false);
assert.equal(run('state.records.length'),countBeforeUX);
assert.equal(run("Object.values(mealFoodIdeas).flat().every(x=>foods.some(f=>f[0]===x[1]))"),true);
// Previously saved category stays untouched even if the old hour is unusual.
target=makeMeal('old-id');nodes['#record-form']=target;
target.controls.category.value='Café da manhã';target.controls.time.value='20:11';
run("openRecord('meals',{id:'old-id',type:'meals',date:day,time:'20:11',category:'Café da manhã',name:'Pão',qty:1,unit:'unidade(s)',kcal:100})");
input('time','21:00');
assert.equal(target.controls.category.value,'Café da manhã');
assert.equal(run("mealMomentManual"),true);
console.log('PASS: horários, sugestão editável de momento, alimentos contextuais, ações do rodapé e preservação da categoria anterior.');
