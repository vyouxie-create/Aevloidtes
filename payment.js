const ORDERS_KEY = "aevlo_orders";
const id=sessionStorage.getItem("aevloOrderId");
const detail=document.getElementById("detail");
const done=document.getElementById("done");

function getOrder() {
  const list=JSON.parse(localStorage.getItem(ORDERS_KEY)||"[]");
  return list.find(o=>o.id===id);
}
function render() {
  const o=getOrder();
  if(!o){detail.textContent="Order tidak ditemukan.";done.disabled=true;return;}
  detail.innerHTML=`Order: <b>${o.id}</b><br>${o.game} · ${o.packageName}<br><b>Rp ${Number(o.price).toLocaleString("id-ID")}</b><br><span id="statusText">${o.status==="PAID"?"Pembayaran sudah dikonfirmasi admin.":"Menunggu konfirmasi admin setelah pembayaran."}</span>`;
  if(o.status==="PAID"){
    done.disabled=false;
    done.textContent="Lanjut ke WhatsApp →";
    done.onclick=()=>{
      const text=`Halo AEVLO, pembayaran saya sudah dikonfirmasi.%0AID Order: ${encodeURIComponent(o.id)}%0AID Customer: ${encodeURIComponent(o.playerId)}${o.zoneId ? "%0AZone: "+encodeURIComponent(o.zoneId) : ""}%0AHarga: Rp ${Number(o.price).toLocaleString("id-ID")}`;
      window.open("https://wa.me/6287735545321?text="+text,"_blank");
    };
  } else {
    done.disabled=true;
    done.textContent="Menunggu Konfirmasi Admin...";
  }
}
render();
setInterval(render,1500);
window.addEventListener("storage",render);
