/* SITE ENGINE: draws the pages. You normally never need to edit this. */
var VIEWS={home:["Home",home],journal:["Journal",journal],costs:["Costs",costs],mistakes:["Mistakes",mistakes]};
var NAVKEYS=["journal","costs","mistakes"];
var active="All",term="";

function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function add(p){for(var i=1;i<arguments.length;i++)if(arguments[i])p.appendChild(arguments[i]);return p}
function money(n){return "$"+n.toFixed(2)}
function fmtDate(d){return new Date(d+"T12:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}
function draftNote(){return CONFIG.draft?el("div","draft","Draft: placeholder content. Replace it with your real details, then set draft to false in the edit block."):null}
function sorted(){return ENTRIES.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:b.day-a.day})}
function wrapW(m){var w=el("div","w");w.appendChild(m);return w}

function entryCard(e){
  var d=el("article","entry"),m=el("div","meta");
  add(m,el("span","tag",e.plant+" · Day "+e.day+(e.stage?" · "+e.stage:"")),el("span","date",fmtDate(e.date)));
  add(d,m,el("h3",null,e.title),el("p",null,e.note));
  if(e.tags&&e.tags.length){var p=el("div","pills");e.tags.forEach(function(t){p.appendChild(el("span",null,t))});d.appendChild(p)}
  if(e.video){var a=el("a","btn","Watch the video");a.href=e.video;a.target="_blank";a.rel="noopener";d.appendChild(a)}
  return d;
}
function emptyEntries(){
  var e=el("div","empty");
  e.appendChild(el("p",null,"The first journal entries are on the way. Until then, the daily videos are on the channel."));
  var a=el("a","btn","Watch on YouTube");a.href=CONFIG.channel;a.target="_blank";a.rel="noopener";e.appendChild(a);
  return e;
}
function signupBox(){
  if(!CONFIG.signup)return null;
  var b=el("div","cta noprint");
  add(b,el("h3",null,"Get the next update in your inbox"),el("p",null,"One email when something big happens in the closet. No spam, no selling."));
  var a=el("a","btn","Join the list");a.href=CONFIG.signup;a.target="_blank";a.rel="noopener";b.appendChild(a);
  return b;
}

function home(){
  var f=document.createDocumentFragment(),h=el("section","hero"),w=el("div","w");
  add(w,el("h1",null,"Bagseed in a closet. Logged from day one."),
    el("p",null,"A daily grow journal with the real numbers, real costs and real mistakes. Follow the plants, then steal what works."));
  var r=el("div","row"),a=el("a","btn","Read the journal");a.href="journal.html";
  var b=el("a","btn alt","Watch on YouTube");b.href=CONFIG.channel;b.target="_blank";b.rel="noopener";
  add(r,a,b);w.appendChild(r);h.appendChild(w);f.appendChild(h);
  var c=el("div","w"),s=el("div","stats");
  var days=ENTRIES.length?Math.max.apply(null,ENTRIES.map(function(e){return e.day})):0;
  [[days,"days logged"],[PLANTS.length,"plants tracked"],[ENTRIES.length,"journal entries"],[CONFIG.hours+"/"+(24-CONFIG.hours),"light schedule"]].forEach(function(x){
    var d=el("div","stat");add(d,el("b",null,String(x[0])),el("span",null,x[1]));s.appendChild(d)});
  c.appendChild(s);
  var m=el("main");
  m.appendChild(el("h2",null,"Explore"));
  var g=el("div","grid");
  [["costs","The real costs","What this grow actually costs, to the cent."],["mistakes","What I got wrong","The mistakes, and what I changed."]].forEach(function(x){
    var k=el("a","card");k.href=x[0]+".html";add(k,el("span","tag",x[1]),el("p",null,x[2]));g.appendChild(k)});
  m.appendChild(g);
  m.appendChild(el("h2",null,"Latest from the closet"));
  var rows=sorted().slice(0,3);
  if(rows.length)rows.forEach(function(e){m.appendChild(entryCard(e))});else m.appendChild(emptyEntries());
  add(m,signupBox());
  c.appendChild(m);f.appendChild(c);return f;
}

function journal(){
  var m=el("main");
  add(m,el("h2",null,"The journal"),el("p","lead","Every update, by plant. Search for a problem, a stage or a day."));
  var bar=el("div","bar");
  ["All"].concat(PLANTS).forEach(function(p){
    var b=el("button","chip",p);b.setAttribute("aria-pressed",String(p===active));
    b.onclick=function(){active=p;draw()};bar.appendChild(b)});
  var q=el("input");q.type="search";q.placeholder="Search (e.g. yellow leaves, watering, day 20)";q.value=term;
  var box=el("div");
  function list(){
    box.textContent="";
    var rows=sorted().filter(function(e){
      if(active!=="All"&&e.plant!==active)return false;
      return !term||(e.title+" "+e.note+" "+(e.tags||[]).join(" ")+" day "+e.day+" "+(e.stage||"")).toLowerCase().indexOf(term)>-1});
    if(!rows.length)box.appendChild(ENTRIES.length?el("div","empty","Nothing matches that. Try different words."):emptyEntries());
    rows.forEach(function(e){box.appendChild(entryCard(e))});
  }
  q.oninput=function(){term=q.value.trim().toLowerCase();list()};
  add(m,bar,q,box);list();
  return wrapW(m);
}

function costs(){
  var m=el("main");
  add(m,el("h2",null,"The real costs"),el("p","lead","What this grow costs, with nothing hidden. If a grow can’t pay for itself, you should know that before you start."),draftNote());
  var tb=el("table"),th=el("thead"),tr=el("tr");
  add(tr,el("th",null,"Item"),el("th","n","Cost"));th.appendChild(tr);tb.appendChild(th);
  var body=el("tbody"),total=0;
  COSTS.forEach(function(c){var r=el("tr");add(r,el("td",null,c[0]),el("td","n",c[1]==null?"—":money(c[1])));if(c[1]!=null)total+=c[1];body.appendChild(r)});
  var elec=CONFIG.watts*CONFIG.hours/1000*CONFIG.days*CONFIG.rate;
  var er=el("tr");add(er,el("td",null,"Electricity, light only (est. "+CONFIG.watts+" W × "+CONFIG.hours+" h × "+CONFIG.days+" days)"),el("td","n",money(elec)));body.appendChild(er);
  total+=elec;tb.appendChild(body);
  var tf=el("tfoot"),t1=el("tr");add(t1,el("td",null,"Total so far"),el("td","n",money(total)));tf.appendChild(t1);
  if(CONFIG.grams>0){var t2=el("tr");add(t2,el("td",null,"Cost per gram ("+CONFIG.grams+" g harvested)"),el("td","n",money(total/CONFIG.grams)));tf.appendChild(t2)}
  tb.appendChild(tf);
  var wr=el("div","wrap");wr.appendChild(tb);
  var note=el("p","lead","Items marked — aren’t filled in yet. The cost per gram appears here after the harvest is weighed.");note.style.marginTop="14px";
  add(m,wr,note);
  return wrapW(m);
}

function mistakes(){
  var m=el("main");
  add(m,el("h2",null,"What I got wrong"),el("p","lead","Everyone posts the wins. Here’s the other half."),draftNote());
  MISTAKES.forEach(function(x){
    var c=el("div","card");c.style.marginBottom="12px";
    add(c,el("span","tag","Mistake"),el("h3",null,x.t),el("p",null,x.w),el("p",null,"What I changed: "+x.f));m.appendChild(c)});
  return wrapW(m);
}

function draw(){
  var h=document.body.dataset.page||"home";if(!VIEWS[h])h="home";
  var v=document.getElementById("view");v.textContent="";v.appendChild(VIEWS[h][1]());
  var n=document.getElementById("nav");n.textContent="";
  NAVKEYS.forEach(function(k){var a=el("a",k===h?"on":"",VIEWS[k][0]);a.href=k+".html";n.appendChild(a)});
}
draw();
