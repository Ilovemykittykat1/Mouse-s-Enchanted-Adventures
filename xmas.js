/* Holiday sparkle: promo bar, countdown, falling snow */
(function(){
  var d=new Date(),y=d.getFullYear(),x=new Date(y,11,25);
  if(d>x&&!(d.getMonth()==11&&d.getDate()==25))x=new Date(y+1,11,25);
  var days=Math.ceil((x-d)/864e5),left=days<=0?"Merry Christmas!":days+(days==1?" day":" days")+" until Christmas";
  var bar=document.createElement("div");bar.className="promo";
  bar.innerHTML="\u2726 The Holiday Collection \u00b7 "+left+" \u00b7 <a href=\"product.html\">Shop gifts</a> \u2726";
  document.body.insertBefore(bar,document.body.firstChild);
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var s=document.createElement("div");s.className="snow";s.setAttribute("aria-hidden","true");
  var g=["\u2744","\u2745","\u2726","\u2022","\u2727"];
  for(var i=0;i<34;i++){var f=document.createElement("span");f.className="flake";
    f.textContent=g[i%g.length];f.style.left=Math.random()*100+"%";
    f.style.fontSize=(8+Math.random()*16)+"px";
    f.style.animationDuration=(9+Math.random()*10)+"s";f.style.animationDelay=(-Math.random()*16)+"s";
    f.style.setProperty("--dx",(Math.random()*80-40)+"px");s.appendChild(f);}
  document.body.appendChild(s);
})();
