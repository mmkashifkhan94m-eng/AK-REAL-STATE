const PHONE = "923131365510";
const ADMIN_PASSWORD = "AKadmin2026!"; // Demo only. Do not use this client-side password for a live production admin system.
const starterListings = [
  {id:"sample-1",title:"Modern Family Home",price:"Contact for price",location:"Sukkur, Sindh",status:"For Sale",category:"House",description:"Sample listing — replace with a verified property.",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"},
  {id:"sample-2",title:"Residential Plot Opportunity",price:"Contact for price",location:"Sukkur, Sindh",status:"For Sale",category:"Plot",description:"Sample listing — replace with a verified property.",image:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80"},
  {id:"sample-3",title:"Commercial Space",price:"Contact for price",location:"Sukkur, Sindh",status:"For Rent",category:"Commercial",description:"Sample listing — replace with a verified property.",image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"}
];
let listings = loadListings();
let activeFilter = "All";
const $ = (id) => document.getElementById(id);
function loadListings(){try{const saved=localStorage.getItem("ak-real-state-listings");return saved?JSON.parse(saved):starterListings.slice()}catch{return starterListings.slice()}}
function saveListings(){localStorage.setItem("ak-real-state-listings",JSON.stringify(listings))}
function escapeHTML(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderListings(){
  const type=$("searchType").value, category=$("searchCategory").value;
  const shown=listings.filter(p=>(activeFilter==="All"||p.status===activeFilter)&&(type==="All"||p.status===type)&&(category==="All"||p.category===category));
  $("listingCount").textContent=`${shown.length} ${shown.length===1?"property":"properties"} found`;
  $("propertyGrid").innerHTML=shown.length?shown.map(p=>`<article class="property-card"><div class="property-photo" style="background-image:url('${escapeHTML(p.image||"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80")}')"><span class="property-badge">${escapeHTML(p.status)}</span></div><div class="property-card-body"><div class="property-location">⌖ ${escapeHTML(p.location)}</div><h3>${escapeHTML(p.title)}</h3><div class="property-bottom"><span class="property-price">${escapeHTML(p.price)}</span><span class="property-category">${escapeHTML(p.category)}</span></div><a class="property-contact" href="https://wa.me/${PHONE}?text=${encodeURIComponent("Hello AK REAL STATE, I am interested in: "+p.title+" ("+p.location+"). Please share details.")}" target="_blank" rel="noopener">Enquire about property ↗</a></div></article>`).join(""):`<div class="empty-state">No matching listings right now. Contact us and tell us what you're looking for.</div>`;
}
document.querySelectorAll(".filter-pill").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter-pill").forEach(b=>b.classList.remove("active"));btn.classList.add("active");activeFilter=btn.dataset.filter;renderListings()}));
$("searchButton").addEventListener("click",()=>{activeFilter="All";document.querySelectorAll(".filter-pill").forEach(b=>b.classList.toggle("active",b.dataset.filter==="All"));renderListings();$("properties").scrollIntoView({behavior:"smooth"})});
$("searchType").addEventListener("change",renderListings);$("searchCategory").addEventListener("change",renderListings);
$("year").textContent=new Date().getFullYear();
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
$("contactForm").addEventListener("submit",e=>{e.preventDefault();const data=new FormData(e.currentTarget);const msg=`Hello AK REAL STATE,%0AName: ${encodeURIComponent(data.get("name"))}%0APhone: ${encodeURIComponent(data.get("phone"))}%0AInterested in: ${encodeURIComponent(data.get("interest"))}%0AMessage: ${encodeURIComponent(data.get("message")||"Please contact me.")}`;window.open(`https://wa.me/${PHONE}?text=${msg}`,"_blank","noopener");});
function openAdmin(){$("adminModal").classList.add("open");$("adminModal").setAttribute("aria-hidden","false")}
function closeAdmin(){$("adminModal").classList.remove("open");$("adminModal").setAttribute("aria-hidden","true")}
$("adminLaunch").addEventListener("click",openAdmin);$("closeAdmin").addEventListener("click",closeAdmin);$("adminModal").addEventListener("click",e=>{if(e.target===$("adminModal"))closeAdmin()});
$("loginForm").addEventListener("submit",e=>{e.preventDefault();if($("adminPassword").value===ADMIN_PASSWORD){$("adminLogin").hidden=true;$("adminDashboard").hidden=false;renderAdminList()}else alert("Incorrect password. Please try again.")});
function renderAdminList(){$("adminList").innerHTML=listings.length?listings.map(p=>`<div class="admin-list-item"><div><strong>${escapeHTML(p.title)}</strong><small>${escapeHTML(p.status)} · ${escapeHTML(p.price)} · ${escapeHTML(p.location)}</small></div><div><button data-edit="${escapeHTML(p.id)}">Edit</button><button data-delete="${escapeHTML(p.id)}">Delete</button></div></div>`).join(""):"<p>No listings yet. Add your first property above.</p>";$("adminList").querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>editProperty(b.dataset.edit)));$("adminList").querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{if(confirm("Delete this property listing?")){listings=listings.filter(p=>p.id!==b.dataset.delete);saveListings();renderAdminList();renderListings()}}))}
function editProperty(id){const p=listings.find(x=>x.id===id);if(!p)return;$("editId").value=p.id;$("pTitle").value=p.title;$("pPrice").value=p.price;$("pLocation").value=p.location;$("pStatus").value=p.status;$("pCategory").value=p.category;$("pImage").value=p.image||"";$("pDescription").value=p.description||"";$("saveProperty").textContent="Save changes";$("propertyForm").scrollIntoView({behavior:"smooth"})}
function clearPropertyForm(){$("propertyForm").reset();$("editId").value="";$("saveProperty").textContent="Add property"}
$("cancelEdit").addEventListener("click",clearPropertyForm);
$("propertyForm").addEventListener("submit",e=>{e.preventDefault();const id=$("editId").value;const item={id:id||"p-"+Date.now(),title:$("pTitle").value.trim(),price:$("pPrice").value.trim(),location:$("pLocation").value.trim(),status:$("pStatus").value,category:$("pCategory").value,image:$("pImage").value.trim(),description:$("pDescription").value.trim()};if(id)listings=listings.map(p=>p.id===id?item:p);else listings.unshift(item);saveListings();clearPropertyForm();renderAdminList();renderListings();alert("Listing saved on this device.")});
$("logoutButton").addEventListener("click",()=>{$("adminDashboard").hidden=true;$("adminLogin").hidden=false;$("adminPassword").value="";closeAdmin()});
renderListings();
