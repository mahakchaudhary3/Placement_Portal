(() => {
 if(!PlacementAuth.guard("student"))return;
 const user=PlacementAuth.user(),up=document.querySelector("#upcoming"),past=document.querySelector("#past");if(!up||!past)return;
 const fmtDate=v=>new Date(`${v}T00:00:00`).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
 const makeCard=i=>{
  const card=document.createElement("article");card.className="interview-card";
  const side=document.createElement("div");side.className="company-side";
  const logo=document.createElement("div");logo.className="company-logo";logo.textContent=(i.company||"C")[0];
  const wrap=document.createElement("div"),h=document.createElement("h3"),r=document.createElement("p");
  h.textContent=i.company||"Company";r.textContent=`${i.round||"Interview"}${i.role?" • "+i.role:""}`;wrap.append(h,r);side.append(logo,wrap);
  const info=document.createElement("div");info.className="interview-info";
  [["Date",fmtDate(i.date)],["Time",i.time],["Mode",i.mode]].forEach(([k,v])=>{const d=document.createElement("div"),s=document.createElement("small"),b=document.createElement("strong");s.textContent=k;b.textContent=v||"—";d.append(s,b);info.append(d);});
  const note=document.createElement("div");note.className="instructions";note.textContent=i.notes||`Scheduled from your ${i.company} application. Please be prepared.`;
  const footer=document.createElement("div");footer.className="card-footer";footer.textContent="Application-linked interview";
  card.append(side,info,note,footer);return card;
 };
 PortalDB.get(`interviews?studentId=${user.id}`).then(items=>{
  up.querySelectorAll(".interview-card,.empty-state").forEach(x=>x.remove());past.querySelectorAll(".interview-card,.empty-state").forEach(x=>x.remove());
  const now=new Date();
  const future=items.filter(i=>new Date(`${i.date}T${i.time||"23:59"}:00`)>now).sort((a,b)=>new Date(`${a.date}T${a.time||"00:00"}`)-new Date(`${b.date}T${b.time||"00:00"}`));
  const elapsed=items.filter(i=>!future.includes(i)).sort((a,b)=>new Date(`${b.date}T${b.time||"00:00"}`)-new Date(`${a.date}T${a.time||"00:00"}`));
  [[up,future,"No upcoming interviews scheduled."],[past,elapsed,"No past interviews."]].forEach(([section,list,msg])=>{
   section.querySelector(".section-title span").textContent=`${list.length} ${section.id==="upcoming"?"scheduled":"past"}`;
   if(!list.length){const p=document.createElement("p");p.className="empty-state";p.textContent=msg;section.append(p);}
   list.forEach(i=>section.append(makeCard(i)));
  });
 }).catch(()=>{const p=document.createElement("p");p.textContent="Could not load interviews. Check JSON Server connection.";up.append(p);});
 const name=document.querySelector(".topbar .student strong");if(name)name.textContent=user.name;
})();