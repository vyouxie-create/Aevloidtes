const ORDERS_KEY = "aevlo_orders";

const games = {
  "Free Fire":[["5 Diamond",1000],["12 Diamond",2000],["50 Diamond",8000],["70 Diamond",11000],["80 Diamond",13000],["100 Diamond",17000],["140 Diamond",21000],["200 Diamond",32000],["355 Diamond",55000],["420 Diamond",65000],["500 Diamond",75000]],
  "Mobile Legends":[["10 Diamond",4000],["20 Diamond",7000],["56 Diamond",17000],["110 Diamond",33000],["223 Diamond",65000],["570 Diamond",165000]]
};

let current="Free Fire", selected=null;
const $=id=>document.getElementById(id);
const rupiah=n=>"Rp "+n.toLocaleString("id-ID");

function render(){
  $("packages").innerHTML=games[current].map((p,i)=>`<button class="package ${selected===i?"active":""}" data-i="${i}"><b>${p[0]}</b><small>Instant</small><strong>${rupiah(p[1])}</strong></button>`).join("");
  document.querySelectorAll(".package").forEach(b=>b.onclick=()=>{selected=+b.dataset.i;render()});
}
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{
  document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));t.classList.add("active");
  current=t.dataset.game;selected=null;$("zoneLabel").classList.toggle("hidden",current!=="Mobile Legends");render();
});

$("checkout").onclick=()=>{
  const playerId=$("playerId").value.trim(), zoneId=$("zoneId").value.trim(), phone=$("customerPhone").value.trim();
  if(!playerId)return toast("Isi User ID terlebih dahulu.");
  if(current==="Mobile Legends"&&!zoneId)return toast("Isi Zone / Server terlebih dahulu.");
  if(selected===null)return toast("Pilih nominal terlebih dahulu.");

  const p=games[current][selected];
  const id="AEVLO-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
  const order={
    id, game:current, playerId, zoneId:current==="Mobile Legends"?zoneId:"",
    packageName:p[0], price:p[1], customerPhone:phone,
    status:"PENDING", createdAt:new Date().toISOString()
  };

  const list=JSON.parse(localStorage.getItem(ORDERS_KEY)||"[]");
  list.push(order);
  localStorage.setItem(ORDERS_KEY,JSON.stringify(list));
  sessionStorage.setItem("aevloOrderId",id);
  location.href="payment.html";
};

function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
render();
