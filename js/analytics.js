/* ANALYTICS: Google Analytics 4 with a consent banner. Set gaId in js/config.js. */
(function(){
  var KEY="ss_consent";
  window.resetConsent=function(){try{localStorage.removeItem(KEY)}catch(e){}location.reload()};
  var id=(typeof CONFIG!=="undefined"&&CONFIG.gaId)||"";
  if(!/^G-[A-Z0-9]+$/.test(id))return;
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}
  gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  var on=false;
  function load(){
    on=true;
    var s=document.createElement("script");s.async=true;
    s.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.appendChild(s);
    gtag("js",new Date());gtag("consent","update",{analytics_storage:"granted"});
    gtag("config",id,{anonymize_ip:true});
  }
  function banner(){
    var b=document.createElement("div");b.className="consent";
    var p=document.createElement("div");
    p.textContent="I use Google Analytics to see which pages get read. It only runs if you accept.";
    var r=document.createElement("div");r.className="row";
    var y=document.createElement("button");y.className="btn sm";y.textContent="Accept";
    var n=document.createElement("button");n.className="btn alt sm";n.textContent="Decline";
    function done(v){try{localStorage.setItem(KEY,v)}catch(e){}b.remove();if(v==="yes")load()}
    y.onclick=function(){done("yes")};n.onclick=function(){done("no")};
    r.appendChild(y);r.appendChild(n);b.appendChild(p);b.appendChild(r);document.body.appendChild(b);
  }
  var c=null;try{c=localStorage.getItem(KEY)}catch(e){}
  if(c==="yes")load();else if(c!=="no")banner();
  document.addEventListener("click",function(e){
    if(!on)return;var a=e.target.closest&&e.target.closest("a");if(!a||!a.href)return;
    gtag("event",a.hostname!==location.hostname?"outbound_click":"internal_click",{link_url:a.href,link_text:(a.textContent||"").slice(0,60)});
  });
})();
