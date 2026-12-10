const seed=[
 {id:1,title:"Город под стеклом",author:"А. Нурланов",price:3200,cat:"Фантастика",img:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80"},
 {id:2,title:"Последний сигнал",author:"М. Серикова",price:2800,cat:"Детектив",img:"https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80"},
 {id:3,title:"Тени старого города",author:"Д. Ахметов",price:3500,cat:"Детектив",img:"https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=600&q=80"},
 {id:4,title:"Путь к звёздам",author:"Е. Толеуов",price:4100,cat:"Фантастика",img:"https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80"},
 {id:5,title:"История степных дорог",author:"К. Садыкова",price:3900,cat:"Тарих",img:"https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80"},
 {id:6,title:"Маленькая лаборатория",author:"Р. Иманов",price:3000,cat:"Ғылым",img:"https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80"},
 {id:7,title:"Остров без карты",author:"Н. Байжан",price:2700,cat:"Шытырман",img:"https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&w=600&q=80"}
];
const $=id=>document.getElementById(id);
let books=JSON.parse(localStorage.getItem("kitap_books")||"null")||seed;
let cart=JSON.parse(localStorage.getItem("kitap_cart")||"{}");
const money=n=>new Intl.NumberFormat("kk-KZ").format(n)+" ₸";
const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderBooks(){
 let q=$("q").value.toLocaleLowerCase(),cat=$("filter").value,sort=$("sort").value;
 let list=books.filter(b=>(b.title+" "+b.author).toLocaleLowerCase().includes(q)&&(!cat||b.cat===cat));
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("books").innerHTML=list.length?list.map(b=>`<article class="book-card">
  <div class="book-photo-wrap"><img class="book-photo" src="${safe(b.img||seed[0].img)}" alt="${safe(b.title)}" loading="lazy"><span class="book-category">${safe(b.cat)}</span></div>
  <div class="book-info"><h3>${safe(b.title)}</h3><p class="book-author">${safe(b.author)}</p><div class="book-foot"><span class="book-price">${money(b.price)}</span><button class="add-btn" aria-label="Себетке қосу" onclick="addToCart(${b.id})">+</button></div></div>
 </article>`).join(""):'<p>Іздеу бойынша кітап табылмады.</p>';
}
function persist(){localStorage.setItem("kitap_cart",JSON.stringify(cart));renderCart()}
function addToCart(id){cart[id]=(cart[id]||0)+1;persist();toast("Кітап себетке қосылды")}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];persist()}
function renderCart(){
 let entries=Object.entries(cart).filter(([id,n])=>n>0),count=entries.reduce((s,[id,n])=>s+n,0),total=0;
 $("cartCount").textContent=count;$("drawerCount").textContent=`(${count})`;
 $("cartItems").innerHTML=entries.length?entries.map(([id,n])=>{let b=books.find(x=>x.id==id);if(!b)return "";total+=b.price*n;return `<div class="cart-row"><img src="${safe(b.img)}" alt=""><div><h4>${safe(b.title)}</h4><small>${money(b.price)}</small><div class="qty"><button onclick="changeQty(${b.id},-1)">−</button><span>${n}</span><button onclick="changeQty(${b.id},1)">+</button></div></div><span class="line-price">${money(b.price*n)}</span></div>`}).join(""):'<div class="empty-cart">Себетіңіз әзірге бос.<br>Ұнаған кітапты таңдап, осында қосыңыз.</div>';
 $("subtotal").textContent=money(total);$("checkoutTotal").textContent=money(total);$("checkoutOpen").disabled=!count;$("checkoutOpen").style.opacity=count?1:.45;
 const inlineCount=$("inlineCartCount"),inlineTotal=$("inlineSubtotal"),inlineItems=$("inlineCartItems");
 if(inlineCount)inlineCount.textContent=count;
 if(inlineTotal)inlineTotal.textContent=money(total);
 if(inlineItems)inlineItems.innerHTML=entries.length?entries.map(([id,n])=>{let b=books.find(x=>x.id==id);if(!b)return "";return `<div class="inline-cart-item"><img src="${safe(b.img)}" alt=""><div class="inline-cart-detail"><b>${safe(b.title)}</b><small>${n} дана × ${money(b.price)}</small></div><div class="inline-cart-price">${money(b.price*n)}<button onclick="changeQty(${b.id},-${n})">Алып тастау</button></div></div>`}).join(""):'<p>Себет әзірге бос. Кітапты «+» батырмасымен қосыңыз.</p>';
}
function openCart(){$("cartDrawer").classList.add("open");$("backdrop").classList.add("show")}
function closeCart(){$("cartDrawer").classList.remove("open");$("backdrop").classList.remove("show")}
function openModal(){$("modalBackdrop").classList.add("show");$("checkoutModal").hidden=false;$("successModal").hidden=true}
function closeModal(){$("modalBackdrop").classList.remove("show")}
let toastTimer;function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),2200)}
$("q").addEventListener("input",renderBooks);$("filter").addEventListener("change",renderBooks);$("sort").addEventListener("change",renderBooks);
$("cartOpen").addEventListener("click",openCart);$("cartClose").addEventListener("click",closeCart);$("backdrop").addEventListener("click",closeCart);
$("checkoutOpen").addEventListener("click",()=>{if(Object.keys(cart).length){closeCart();openModal()}});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",closeModal));
$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))closeModal()});
$("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!Object.keys(cart).length)return;
 const form=new FormData(e.currentTarget),name=form.get("name"),total=Object.entries(cart).reduce((s,[id,n])=>{let b=books.find(x=>x.id==id);return s+(b?b.price*n:0)},0);
 $("successText").textContent=`${name}, тапсырысыңыз (${money(total)}) қабылданды. Бұл демонстрациялық тапсырыс, нақты төлем алынған жоқ.`;
 cart={};persist();e.currentTarget.reset();$("checkoutModal").hidden=true;$("successModal").hidden=false;
});
$("successClose").addEventListener("click",closeModal);
$("authOpen").addEventListener("click",()=>toast("Кіру модулі келесі кезеңде қосылады"));
renderBooks();renderCart();
