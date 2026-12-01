const quotes=[
{text:"The secret of getting ahead is getting started.",author:"Mark Twain",category:"MOMENTUM"},
{text:"It always seems impossible until it’s done.",author:"Nelson Mandela",category:"COURAGE"},
{text:"Simplicity boils down to two steps: identify the essential. Eliminate the rest.",author:"Leo Babauta",category:"CLARITY"},
{text:"Great things are done by a series of small things brought together.",author:"Vincent van Gogh",category:"PATIENCE"},
{text:"You do not rise to the level of your goals. You fall to the level of your systems.",author:"James Clear",category:"HABITS"},
{text:"Nothing will work unless you do.",author:"Maya Angelou",category:"ACTION"},
{text:"The future depends on what you do today.",author:"Mahatma Gandhi",category:"INTENTION"},
{text:"A year from now you may wish you had started today.",author:"Karen Lamb",category:"BEGINNINGS"},
{text:"The only way out is through.",author:"Robert Frost",category:"RESILIENCE"},
{text:"Make each day your masterpiece.",author:"John Wooden",category:"CRAFT"},
{text:"Knowing is not enough; we must apply. Willing is not enough; we must do.",author:"Johann Wolfgang von Goethe",category:"PRACTICE"},
{text:"Small disciplines repeated with consistency every day lead to great achievements.",author:"John C. Maxwell",category:"CONSISTENCY"}
];
let current=0, saved=JSON.parse(localStorage.getItem("motifSaved")||"[]");
const $=id=>document.getElementById(id);
function render(){const q=quotes[current];$("quoteText").textContent=q.text;$("quoteAuthor").textContent=q.author;$("quoteCategory").textContent=q.category;$("counter").textContent=`${String(current+1).padStart(2,"0")} — ${String(quotes.length).padStart(2,"0")}`;$("quoteStage").style.animation="none";void $("quoteStage").offsetWidth;$("quoteStage").style.animation="rise .45s ease";$("saveBtn").classList.toggle("active",saved.some(x=>x.text===q.text));$("saveBtn").innerHTML=saved.some(x=>x.text===q.text)?"♥ &nbsp; SAVED TO FAVOURITES":"♡ &nbsp; SAVE TO FAVOURITES";}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1800)}
function persist(){localStorage.setItem("motifSaved",JSON.stringify(saved));$("savedCount").textContent=String(saved.length).padStart(2,"0");renderSaved();render()}
function renderSaved(){$("savedList").innerHTML=saved.length?saved.map((q,i)=>`<article class="saved-item"><button class="remove-save" data-remove="${i}" aria-label="Remove saved quote">×</button><p>“${q.text}”</p><small>${q.author.toUpperCase()} · ${q.category}</small></article>`).join(""):'<p class="empty-state">Your notebook is waiting. Save a line that speaks to you and it will appear here.</p>'}
$("nextBtn").onclick=()=>{current=(current+1)%quotes.length;render()};$("prevBtn").onclick=()=>{current=(current-1+quotes.length)%quotes.length;render()};$("randomBtn").onclick=()=>{let n;do{n=Math.floor(Math.random()*quotes.length)}while(n===current&&quotes.length>1);current=n;render()};
$("saveBtn").onclick=()=>{const q=quotes[current];const i=saved.findIndex(x=>x.text===q.text);if(i>=0){saved.splice(i,1);toast("Removed from your notebook")}else{saved.unshift(q);toast("Saved to your notebook")}persist()};
$("copyBtn").onclick=async()=>{const q=quotes[current];try{await navigator.clipboard.writeText(`“${q.text}” — ${q.author}`);toast("Quote copied")}catch{toast("Copy is unavailable in this browser")}};
$("openSaved").onclick=()=>{$("savedDrawer").classList.add("open");$("drawerBackdrop").classList.add("open")};function closeDrawer(){$("savedDrawer").classList.remove("open");$("drawerBackdrop").classList.remove("open")}$("closeSaved").onclick=closeDrawer;$("drawerBackdrop").onclick=closeDrawer;
$("savedList").onclick=e=>{const b=e.target.closest("[data-remove]");if(b){saved.splice(Number(b.dataset.remove),1);persist();toast("Removed from your notebook")}};
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight")$("nextBtn").click();if(e.key==="ArrowLeft")$("prevBtn").click();if(e.key==="Escape")closeDrawer()});
$("quoteCount").textContent=quotes.length;persist();render();