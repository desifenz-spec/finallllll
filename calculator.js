(function(){
const products=[
{id:"tshirt",label:"T-Shirt",icon:"👕",basePrice:120},
{id:"polo",label:"Polo Shirt",icon:"👔",basePrice:180},
{id:"longsleeve",label:"Long Sleeve",icon:"🧥",basePrice:160},
{id:"hoodie",label:"Hoodie",icon:"🧥",basePrice:350},
{id:"sweatshirt",label:"Sweatshirt",icon:"👘",basePrice:280},
{id:"ziphoodie",label:"Zip-Hoodie",icon:"🧥",basePrice:400},
{id:"tanktop",label:"Tank Top",icon:"🎽",basePrice:90},
{id:"shorts",label:"Shorts",icon:"🩳",basePrice:150},
{id:"joggers",label:"Joggers",icon:"👖",basePrice:250},
{id:"jacket",label:"Jacket",icon:"🧥",basePrice:450}
];
const fabricTypes=[
{id:"cotton",label:"100% Cotton",priceAdd:0},
{id:"polyester",label:"100% Polyester",priceAdd:-15},
{id:"cotton-poly",label:"Cotton-Poly Blend",priceAdd:-5},
{id:"tri-blend",label:"Tri-Blend",priceAdd:20},
{id:"organic",label:"Organic Cotton",priceAdd:40},
{id:"bamboo",label:"Bamboo Cotton",priceAdd:35},
{id:"lycra",label:"Cotton Lycra",priceAdd:15}
];
const fabricWeights=[
{id:"140",label:"140 GSM",priceAdd:-10},
{id:"160",label:"160 GSM",priceAdd:0},
{id:"180",label:"180 GSM",priceAdd:10},
{id:"200",label:"200 GSM",priceAdd:20},
{id:"240",label:"240 GSM",priceAdd:35},
{id:"280",label:"280 GSM",priceAdd:50},
{id:"320",label:"320 GSM",priceAdd:70},
{id:"360",label:"360 GSM",priceAdd:90}
];
const fabricColors=[
{id:"white",label:"White",color:"#FFFFFF",priceAdd:0},
{id:"black",label:"Black",color:"#1a1a1a",priceAdd:8},
{id:"navy",label:"Navy Blue",color:"#1e3a5f",priceAdd:10},
{id:"grey",label:"Melange Grey",color:"#9ca3af",priceAdd:5},
{id:"red",label:"Red",color:"#dc2626",priceAdd:12},
{id:"custom",label:"Custom Dye",color:"linear-gradient(135deg,#f87171,#818cf8,#34d399)",priceAdd:25}
];
const printMethods=[
{id:"screen",label:"Screen Print",pricePerUnit:18,setup:1500},
{id:"dtg",label:"DTG Print",pricePerUnit:35,setup:0},
{id:"dtf",label:"DTF Transfer",pricePerUnit:25,setup:500},
{id:"sublimation",label:"Sublimation",pricePerUnit:30,setup:0},
{id:"embroidery",label:"Embroidery",pricePerUnit:40,setup:2000},
{id:"vinyl",label:"Vinyl/HTV",pricePerUnit:20,setup:0}
];
const labelOptions=[
{id:"none",label:"No Label",priceAdd:0},
{id:"woven",label:"Woven Label",priceAdd:8},
{id:"printed-satin",label:"Printed Satin",priceAdd:5},
{id:"cotton-canvas",label:"Cotton Canvas",priceAdd:10},
{id:"leather-patch",label:"Leather Patch",priceAdd:18}
];
const packagingOptions=[
{id:"polybag",label:"Polybag",priceAdd:3},
{id:"tissue",label:"Tissue Wrap",priceAdd:8},
{id:"box",label:"Individual Box",priceAdd:25},
{id:"premium",label:"Premium Box + Tissue",priceAdd:45},
{id:"none",label:"Unpackaged",priceAdd:0}
];
const fits=["Regular Fit","Relaxed Fit","Slim Fit","Oversized","Boxy/Drop Shoulder"];

// State
let state={product:"tshirt",fabric:"cotton",weight:"180",color:"white",fit:"Regular Fit",prints:[],label:"none",packaging:"polybag",qty:300};

const $=s=>document.querySelector(s);
const fmt=n=>"₹"+n.toLocaleString("en-IN");

function renderProducts(){
  const g=$("#productGrid");g.innerHTML="";
  products.forEach(p=>{
    const d=document.createElement("div");
    d.className="product-card"+(state.product===p.id?" active":"");
    d.innerHTML=`<span class="emoji">${p.icon}</span>${p.label}`;
    d.onclick=()=>{state.product=p.id;renderProducts();calc()};
    g.appendChild(d);
  });
}

function renderChips(container,items,key,multi){
  const g=$(container);g.innerHTML="";
  items.forEach(item=>{
    const c=document.createElement("button");
    c.className="chip";
    const isActive=multi?state[key].includes(item.id):state[key]===item.id||(typeof item==="string"&&state[key]===item);
    if(isActive)c.classList.add("active");
    let html="";
    if(item.color)html+=`<span class="swatch" style="background:${item.color}"></span>`;
    html+=typeof item==="string"?item:item.label;
    if(item.pricePerUnit)html+=` (+${fmt(item.pricePerUnit)}/pc)`;
    c.innerHTML=html;
    c.onclick=()=>{
      if(multi){
        const id=item.id;
        state[key]=state[key].includes(id)?state[key].filter(x=>x!==id):[...state[key],id];
      } else {
        state[key]=typeof item==="string"?item:item.id;
      }
      renderChips(container,items,key,multi);
      if(key==="prints")renderSetupInfo();
      calc();
    };
    g.appendChild(c);
  });
}

function renderSetupInfo(){
  const el=$("#setupInfo");
  if(state.prints.length===0){el.style.display="none";return}
  const parts=state.prints.map(id=>{const m=printMethods.find(p=>p.id===id);return m.setup>0?m.label+": "+fmt(m.setup):null}).filter(Boolean);
  el.style.display="block";
  el.innerHTML="<strong>Setup fees:</strong> "+(parts.length?parts.join(", "):"No setup fees");
}

function calc(){
  const p=products.find(x=>x.id===state.product);
  const f=fabricTypes.find(x=>x.id===state.fabric);
  const w=fabricWeights.find(x=>x.id===state.weight);
  const c=fabricColors.find(x=>x.id===state.color);
  const l=labelOptions.find(x=>x.id===state.label);
  const pk=packagingOptions.find(x=>x.id===state.packaging);
  let unit=p.basePrice+f.priceAdd+w.priceAdd+c.priceAdd+l.priceAdd+pk.priceAdd;
  let totalSetup=0;
  state.prints.forEach(id=>{const m=printMethods.find(x=>x.id===id);unit+=m.pricePerUnit;totalSetup+=m.setup});
  let disc=0;
  if(state.qty>=1000)disc=.15;else if(state.qty>=500)disc=.10;else if(state.qty>=200)disc=.05;
  const discUnit=Math.round(unit*(1-disc));
  const sub=discUnit*state.qty+totalSetup;
  const gst=Math.round(sub*.05);
  const total=sub+gst;
  let weeks=3;if(state.qty>500)weeks=4;if(state.qty>1000)weeks=5;if(state.prints.length>2)weeks+=1;

  // Render summary
  $("#summaryRows").innerHTML=[
    row("Product",p.label),row("Fabric",f.label),row("Weight",w.label),row("Quantity",state.qty.toLocaleString("en-IN")+" pcs")
  ].join("");
  let costHtml=row("Timeline",weeks+" weeks")+row("Unit Cost",fmt(discUnit));
  if(disc>0)costHtml+=`<div class="summary-row"><span class="label">Volume Discount</span><span class="value green">-${(disc*100).toFixed(0)}%</span></div>`;
  if(totalSetup>0)costHtml+=row("Setup Costs",fmt(totalSetup));
  costHtml+=row("Subtotal",fmt(sub))+row("GST (5%)",fmt(gst));
  $("#costRows").innerHTML=costHtml;
  $("#totalPrice").textContent=fmt(total);
}

function row(label,value){return`<div class="summary-row"><span class="label">${label}</span><span class="value">${value}</span></div>`}

// Init
renderProducts();
renderChips("#fitChips",fits,"fit",false);
renderChips("#fabricChips",fabricTypes,"fabric",false);
renderChips("#weightChips",fabricWeights,"weight",false);
renderChips("#colorChips",fabricColors,"color",false);
renderChips("#printChips",printMethods,"prints",true);
renderChips("#labelChips",labelOptions,"label",false);
renderChips("#packagingChips",packagingOptions,"packaging",false);
calc();

// Quantity controls
const qi=$("#qtyInput"),qs=$("#qtySlider");
function setQty(v){state.qty=Math.max(50,Math.min(10000,v));qi.value=state.qty;qs.value=Math.min(5000,state.qty);calc()}
$("#qtyMinus").onclick=()=>setQty(state.qty-50);
$("#qtyPlus").onclick=()=>setQty(state.qty+50);
qi.oninput=()=>setQty(parseInt(qi.value)||50);
qs.oninput=()=>setQty(parseInt(qs.value));
})();
