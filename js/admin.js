/* ADMIN: edits the journal entries in your browser, then exports data/entries.js */
(function(){
  var KEY="ss_admin_entries",list=ENTRIES.slice(),editing=-1,draft=false;
  try{var d=localStorage.getItem(KEY);if(d){list=JSON.parse(d);draft=true}}catch(e){}
  var $=function(i){return document.getElementById(i)};
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function persist(){draft=true;try{localStorage.setItem(KEY,JSON.stringify(list))}catch(e){}}
  var pl=$("pl");(typeof PLANTS!=="undefined"?PLANTS.concat(["Both seeds"]):[]).forEach(function(p){var o=el("option");o.value=p;pl.appendChild(o)});
  function clear(){editing=-1;["plant","day","stage","title","body","tags","video"].forEach(function(i){$(i).value=""});$("date").value=new Date().toISOString().slice(0,10);$("save").textContent="Save entry"}
  function note(){var n=$("note");n.textContent="";if(draft){var d=el("div","draft","You have unsaved changes in this browser. Download entries.js to keep them.");n.appendChild(d)}}
  function draw(){
    note();var box=$("list");box.textContent="";
    var rows=list.map(function(e,i){return{e:e,i:i}}).sort(function(a,b){return a.e.date<b.e.date?1:a.e.date>b.e.date?-1:b.e.day-a.e.day});
    if(!rows.length)box.appendChild(el("p","lead","No entries yet."));
    rows.forEach(function(r){
      var it=el("div","item");
      it.appendChild(el("span",null,r.e.date+" · "+r.e.plant+" · Day "+r.e.day+" · "+r.e.title));
      var b=el("div","row"),ed=el("button","btn alt sm","Edit"),de=el("button","btn alt sm","Delete");ed.style.color=de.style.color="var(--ink)";
      ed.onclick=function(){var e=r.e;editing=r.i;$("plant").value=e.plant;$("day").value=e.day;$("stage").value=e.stage||"";$("date").value=e.date;$("title").value=e.title;$("body").value=e.note;$("tags").value=(e.tags||[]).join(", ");$("video").value=e.video||"";$("save").textContent="Update entry";window.scrollTo(0,0)};
      de.onclick=function(){if(confirm("Delete this entry?")){list.splice(r.i,1);persist();clear();draw()}};
      b.appendChild(ed);b.appendChild(de);it.appendChild(b);box.appendChild(it);
    });
  }
  $("save").onclick=function(){
    var e={plant:$("plant").value.trim(),day:parseInt($("day").value,10),stage:$("stage").value.trim(),date:$("date").value,title:$("title").value.trim(),note:$("body").value.trim(),
      tags:$("tags").value.split(",").map(function(t){return t.trim()}).filter(Boolean)};
    var v=$("video").value.trim();if(v)e.video=v;
    if(!e.stage)delete e.stage;
    if(!e.plant||isNaN(e.day)||!e.date||!e.title||!e.note){alert("Plant, day, date, title and what happened are required.");return}
    if(editing>-1)list[editing]=e;else list.push(e);
    persist();clear();draw();
  };
  $("cancel").onclick=clear;
  $("reset").onclick=function(){if(confirm("Throw away unsaved changes?")){try{localStorage.removeItem(KEY)}catch(e){}list=ENTRIES.slice();draft=false;clear();draw()}};
  $("dl").onclick=function(){
    var txt="/* JOURNAL ENTRIES: easiest to edit with admin.html, then replace this file. */\nvar ENTRIES="+JSON.stringify(list,null,1)+";\n";
    var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/javascript"}));a.download="entries.js";document.body.appendChild(a);a.click();a.remove();
  };
  clear();draw();
})();
