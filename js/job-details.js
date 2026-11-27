(() => {
 const apply=document.querySelector(".apply-button");if(!apply)return;
 const params=new URLSearchParams(location.search);const id=params.get("id");
 let selected=null;
 try{selected=JSON.parse(localStorage.getItem("placementSelectedJob")||"null");}catch{}
 const jobId=id||selected?.id;
 if(!PlacementAuth.guard("student"))return;
 const user=PlacementAuth.user();
 const setStudent=()=>{const n=document.querySelector(".topbar .student strong");const c=document.querySelector(".topbar .student small");if(n)n.textContent=user.name;if(c)c.textContent=user.course||"";};setStudent();
 const formatDeadline=value=>{
  if(!value)return "Not specified";
  // Parse YYYY-MM-DD as a local date to avoid timezone shifting the displayed day.
  const match=String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const date=match?new Date(Number(match[1]),Number(match[2])-1,Number(match[3])):new Date(value);
  return Number.isNaN(date.getTime())?String(value):date.toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
 };
 const renderJob=job=>{
  const title=document.querySelector(".job-title h2"),company=document.querySelector(".job-title p"),logo=document.querySelector(".large-logo");
  if(title)title.textContent=job.role||"";if(company)company.textContent=job.company||"";if(logo)logo.textContent=(job.company||"J").charAt(0);
  const deadline=formatDeadline(job.deadline);
  const deadlineParagraph=[...document.querySelectorAll(".apply-card p")].find(p=>p.textContent.toLowerCase().includes("application deadline"));
  if(deadlineParagraph){
   const strong=deadlineParagraph.querySelector("strong");if(strong)strong.textContent=deadline;else deadlineParagraph.textContent="Application deadline: "+deadline;
  }
  const summary=[...document.querySelectorAll(".quick-card > div")];
  const deadlineRow=summary.find(row=>row.querySelector("small")?.textContent.trim().toLowerCase()==="deadline");
  if(deadlineRow){const value=deadlineRow.querySelector("strong");if(value)value.textContent=deadline;}
  const summaryRows={Company:job.company,Role:job.role,Location:job.location,Package:job.package};
  summary.forEach(row=>{const label=row.querySelector("small")?.textContent.trim();const value=row.querySelector("strong");if(label&&value&&summaryRows[label])value.textContent=summaryRows[label];});
  const description=document.querySelector(".job-description .detail-section p");if(description&&job.description)description.textContent=job.description;
  const spans=document.querySelectorAll(".job-summary span");[job.package,job.location,job.type].forEach((v,i)=>{if(spans[i]&&v)spans[i].textContent=v;});
 };
 (async()=>{
  try{
   const jobs=await PortalDB.get("jobs");const job=jobs.find(j=>String(j.id)===String(jobId))||selected;
   if(!job){apply.disabled=true;apply.textContent="Job unavailable";return;}
   renderJob(job);
   const apps=await PortalDB.get(`applications?studentId=${user.id}`);
   if(apps.some(a=>String(a.jobId)===String(job.id))){apply.classList.add("already-applied");apply.textContent="Already Applied";apply.setAttribute("aria-disabled","true");apply.style.pointerEvents="none";return;}
   apply.addEventListener("click",async e=>{
    e.preventDefault();if(apply.getAttribute("aria-disabled")==="true")return;apply.style.pointerEvents="none";
    try{
     await PortalDB.post("applications",{studentId:user.id,jobId:job.id,company:job.company,role:job.role,status:"Applied",appliedAt:new Date().toISOString()});
     alert("Application submitted successfully!");location.href="applications.html";
    }catch(error){alert(error.message);apply.style.pointerEvents="";}
   });
  }catch(error){alert("Could not connect to JSON Server. Start npm run db first.");}
 })();
})();
