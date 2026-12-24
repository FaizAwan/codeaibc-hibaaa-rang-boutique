
(function(){
"use strict";
/* WhatsApp number — change it here only, every link on the page uses this. */
var WA_NUMBER = "923000000000";
var FREE_OVER = 5000, DELIVERY_FEE = 250;
var SIZES = ["S","M","L","XL"];

var CATS = [
  {id:"lawn",    name:"Women Lawn",      color:"#0e7c7b", img:window.__PIMGS[5],    alt:"Woman in a pink floral lawn suit in a garden", blurb:"Breezy prints & embroidered 3-piece suits for Karachi summers."},
  {id:"festive", name:"Festive / Party", color:"#f04e36", img:window.__PIMGS[6], alt:"Woman in a pastel embroidered festive lehenga", blurb:"Lehengas & formal maxis for mehndi, baraat and walima nights."},
  {id:"abaya",   name:"Abaya & Hijab",   color:"#6d2e5a", img:window.__PIMGS[7],   alt:"Woman in an elegant black abaya and hijab", blurb:"Graceful abayas and modest co-ords in soft, flowing fabrics."},
  {id:"men",     name:"Men Kurta",       color:"#095e5d", img:window.__PIMGS[8],     alt:"Man in a navy kurta shalwar by a pool", blurb:"Classic kurtas & embroidered waistcoats, stitched to fit."},
  {id:"kids",    name:"Kids",            color:"#f2b705", img:window.__PIMGS[9],    alt:"Little girl in a purple party frock", blurb:"Party frocks & Eid kurtas your little ones will love."},
  {id:"western", name:"Western",         color:"#d63a24", img:window.__PIMGS[10], alt:"Woman in a patterned western dress by a yellow wall", blurb:"Midi dresses, denim & floral maxis for everyday glam."}
];
function catName(id){ for(var i=0;i<CATS.length;i++) if(CATS[i].id===id) return CATS[i].name; return id; }
function catColor(id){ for(var i=0;i<CATS.length;i++) if(CATS[i].id===id) return CATS[i].color; return "#6d2e5a"; }

var PRODUCTS = [
  {id:1, cat:"lawn", name:"Gulnaar Lilac Lawn 3-Piece", price:6490, old:8490, isNew:true, img:window.__PIMGS[11], alt:"Lilac floral lawn suit with lace dupatta", fabric:"Printed lawn shirt, trouser & chiffon dupatta with lace detailing.", desc:"Soft lilac florals with delicate lace on the sleeves and dupatta — an easy, elegant pick for daytime daawats and summer evenings."},
  {id:2, cat:"lawn", name:"Dhoop Mustard Lawn 3-Piece", price:5990, old:0, isNew:true, img:window.__PIMGS[12], alt:"Mustard yellow lawn suit by the sea", fabric:"Mustard printed lawn with contrast dupatta & dyed trouser.", desc:"Sunshine mustard with a flowing printed dupatta. Light, breathable and made for Karachi heat."},
  {id:3, cat:"lawn", name:"Neel Kamal Embroidered Kurti", price:4290, old:5490, isNew:false, img:window.__PIMGS[13], alt:"Aqua kurti with pink floral embroidery", fabric:"Aqua cambric kurti with floral thread embroidery.", desc:"A fresh aqua kurti scattered with pink blooms — pair it with white trousers or jeans for an instant lift."},
  {id:4, cat:"festive", name:"Mehndi Raat Lehenga Set", price:18990, old:24990, isNew:false, img:window.__PIMGS[14], alt:"Aqua and pink embroidered lehenga set", fabric:"Embroidered net lehenga, choli & dupatta with hand-finished borders.", desc:"Aqua sparkle with a hot-pink dupatta — made to twirl through mehndi and dholki nights."},
  {id:5, cat:"festive", name:"Zamarud Formal Maxi", price:16490, old:0, isNew:true, img:window.__PIMGS[15], alt:"Teal embroidered formal maxi with dupatta", fabric:"Teal chiffon maxi with dense embroidery & matching dupatta.", desc:"Deep zamarud teal, head-to-toe embroidery and a regal fall — a showstopper for baraat and walima."},
  {id:6, cat:"festive", name:"Rang Barse Festive Lehenga", price:21490, old:27990, isNew:false, img:window.__PIMGS[16], alt:"Pink, green and yellow striped festive lehenga", fabric:"Multi-panel lehenga in pink, green & marigold with gold borders.", desc:"Every rang in one skirt. Bold panels, gold edging and a sunny yellow dupatta for full festive energy."},
  {id:7, cat:"abaya", name:"Noor Classic Black Abaya", price:5490, old:6990, isNew:false, img:window.__PIMGS[17], alt:"Woman walking in a classic black abaya", fabric:"Flowing nida fabric, front-open style with matching hijab.", desc:"The timeless black abaya — clean lines, soft drape and a matching hijab included."},
  {id:8, cat:"abaya", name:"Lavender Breeze Abaya", price:6290, old:0, isNew:true, img:window.__PIMGS[18], alt:"Woman in a flowing lavender abaya", fabric:"Pastel lavender chiffon-blend abaya with wide sleeves.", desc:"A dreamy lavender layer that moves like a breeze — modest, light and quietly striking."},
  {id:9, cat:"abaya", name:"Sahara Modest Co-ord Set", price:7890, old:0, isNew:true, img:window.__PIMGS[19], alt:"Three women in modest co-ord sets in teal and neutrals", fabric:"Two-piece modest co-ord in breathable crepe, hijab-friendly neckline.", desc:"Matching top and wide trousers in calm teal and neutral tones — modest dressing, sorted in one set."},
  {id:10, cat:"men", name:"Karachi Black Kurta Pajama", price:4990, old:6490, isNew:false, img:window.__PIMGS[20], alt:"Man in a black kurta pajama", fabric:"Jet-black wash-and-wear kurta with pajama, ban collar.", desc:"Sharp, simple and always right — the black kurta every wardrobe needs for Eid and evenings out."},
  {id:11, cat:"men", name:"Shahi Embroidered Waistcoat Set", price:8990, old:0, isNew:true, img:window.__PIMGS[21], alt:"Man in a peach embroidered waistcoat over a kurta", fabric:"Embroidered waistcoat with cream kurta pajama.", desc:"Shahi embroidery on a soft peach waistcoat — wedding-season ready in one set."},
  {id:12, cat:"men", name:"Slate Grey Kurta", price:4590, old:0, isNew:false, img:window.__PIMGS[22], alt:"Man in a slate grey kurta", fabric:"Slate grey cotton-blend kurta, mandarin collar, side pockets.", desc:"Understated slate grey with a tailored fall — smart for office, Jummah and dinner alike."},
  {id:13, cat:"kids", name:"Gulabi Party Frock", price:3990, old:5190, isNew:false, img:window.__PIMGS[23], alt:"Little girl in a pink sequinned party frock", fabric:"Pink net frock with sequin bodice & layered skirt.", desc:"Twirl-approved pink with a sparkly bodice — birthday and Eid party favourite."},
  {id:14, cat:"kids", name:"Chand Raat Boys Kurta", price:3290, old:0, isNew:true, img:window.__PIMGS[24], alt:"Boy in a white kurta pajama", fabric:"White cotton kurta pajama, soft against skin.", desc:"Crisp white and comfy all day — a Chand Raat and Eid morning classic for boys."},
  {id:15, cat:"kids", name:"Pari Layered Frock", price:4490, old:0, isNew:false, img:window.__PIMGS[25], alt:"Little girl in a pink layered frock", fabric:"Layered pink net frock with floral appliqué.", desc:"Fairy layers, floral details and a skirt made for spinning — pure pari energy."},
  {id:16, cat:"western", name:"Sea Breeze Midi Dress", price:5590, old:7290, isNew:false, img:window.__PIMGS[26], alt:"Woman in a teal polka-dot midi dress", fabric:"Teal polka-dot georgette midi with smocked waist.", desc:"A breezy teal midi that goes from brunch to beach walk without missing a beat."},
  {id:17, cat:"western", name:"Classic Denim Jacket", price:6490, old:0, isNew:true, img:window.__PIMGS[27], alt:"Woman wearing a classic blue denim jacket", fabric:"Mid-wash denim, button front, chest pockets.", desc:"The forever jacket — throw it over dresses, kurtis or tees, all year round."},
  {id:18, cat:"western", name:"Bagh-e-Bahar Floral Maxi", price:9890, old:12990, isNew:false, img:window.__PIMGS[28], alt:"Woman in a white floral maxi gown", fabric:"Floral chiffon maxi gown with ruffle shoulders.", desc:"A garden in a gown — oversized blooms and a sweeping skirt for special evenings."}
];

var LOOKS = [
  {img:window.__PIMGS[29], alt:"Three women in yellow, pink and blue festive lehengas", title:"Mehndi Trio", sub:"Festive lehengas in marigold, gulabi & neel"},
  {img:window.__PIMGS[30], alt:"Woman in a geometric multicolour saree on a red backdrop", title:"Rang Saree", sub:"Geometric drapes, full colour confidence"},
  {img:window.__PIMGS[31], alt:"Woman in a flowing abaya walking through arches", title:"Arches & Abaya", sub:"Modest elegance in motion"},
  {img:window.__PIMGS[32], alt:"Woman in a lilac lace lawn suit, close up", title:"Lilac Lace", sub:"Lawn details worth a closer look"},
  {img:window.__PIMGS[33], alt:"Man in a cream kurta with embroidered waistcoat", title:"Shahi Waistcoat", sub:"Men's festive, tailored sharp"},
  {img:window.__PIMGS[34], alt:"Woman in a printed western dress crossing a city street", title:"City Western", sub:"Printed dresses for Karachi streets"}
];

function $(id){ return document.getElementById(id); }
function money(n){ return "PKR " + n.toLocaleString("en-PK"); }
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }

/* marquee + whatsapp display */
var offers = ["Free delivery over <b>PKR 5,000</b>","<b>Sale</b> now live — sample prices","COD • JazzCash • EasyPaisa","Sizes <b>S – XL</b> in every style","Order easily on <b>WhatsApp</b>","Tariq Road, Karachi"];
var mhtml = "";
for(var r=0;r<2;r++) offers.forEach(function(o){ mhtml += "<span>" + o + " &nbsp;✿</span>"; });
$("marqueeTrack").innerHTML = mhtml;
var waDisplay = "+" + WA_NUMBER.slice(0,2) + " " + WA_NUMBER.slice(2,5) + " " + WA_NUMBER.slice(5);
document.querySelectorAll(".wa-display").forEach(function(el){ el.textContent = waDisplay; });
document.querySelectorAll("[data-wa]").forEach(function(a){
  a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(a.getAttribute("data-wa"));
  a.target = "_blank"; a.rel = "noopener";
});

/* collections */
$("colGrid").innerHTML = CATS.map(function(c){
  return '<button class="col-card" type="button" data-cat="'+c.id+'" aria-label="Shop '+esc(c.name)+'">' +
    '<img src="'+c.img+'" alt="'+esc(c.alt)+'" loading="lazy">' +
    '<span class="swatch" style="background:'+c.color+'"></span>' +
    '<span class="col-info"><h3>'+esc(c.name)+'</h3><p>'+esc(c.blurb)+'</p>' +
    '<span class="col-shop">Shop now →</span></span></button>';
}).join("");
$("footCats").innerHTML = CATS.map(function(c){
  return '<a href="#shop" data-cat="'+c.id+'">'+esc(c.name)+'</a>';
}).join("");

/* lookbook */
$("lookGrid").innerHTML = LOOKS.map(function(l,i){
  return '<button class="look" type="button" data-look="'+i+'" aria-label="View look: '+esc(l.title)+'">' +
    '<img src="'+l.img+'" alt="'+esc(l.alt)+'" loading="lazy"><span class="zoom" aria-hidden="true">＋</span>' +
    '<figcaption><b>'+esc(l.title)+'</b><span>'+esc(l.sub)+'</span></figcaption></button>';
}).join("");

/* shop state */
var state = {cat:"all", tab:"all", q:"", sort:"featured"};
var selectedSize = {}, loved = {};
PRODUCTS.forEach(function(p){ selectedSize[p.id] = "M"; });

$("catChips").innerHTML = '<button class="chip active" type="button" data-chip="all">All Collections</button>' +
  CATS.map(function(c){ return '<button class="chip" type="button" data-chip="'+c.id+'">'+esc(c.name)+'</button>'; }).join("");

function offPct(p){ return p.old ? Math.round((1 - p.price/p.old)*100) : 0; }
function sizeButtons(p, cls){
  return SIZES.map(function(s){
    return '<button type="button" class="size-btn'+(selectedSize[p.id]===s?" sel":"")+'" data-size="'+s+'" data-pid="'+p.id+'" aria-label="Size '+s+' for '+esc(p.name)+'" aria-pressed="'+(selectedSize[p.id]===s)+'">'+s+'</button>';
  }).join("");
}
function cardHTML(p){
  var badge = p.old ? '<span class="badge badge-sale">SALE</span>' : (p.isNew ? '<span class="badge badge-new">NEW</span>' : "");
  var off = p.old ? '<span class="badge-off">-'+offPct(p)+'%</span>' : "";
  var old = p.old ? '<span class="old-price">'+money(p.old)+'</span><span class="save">Save '+money(p.old-p.price)+'</span>' : "";
  return '<article class="card"><div class="media-wrap">' +
    '<button class="card-media" type="button" data-quick="'+p.id+'" aria-label="Quick view '+esc(p.name)+'">' +
      '<img src="'+p.img+'" alt="'+esc(p.alt)+'" loading="lazy">'+badge+off+
      '<span class="quick-hint">Quick view</span></button>' +
    '<button class="heart'+(loved[p.id]?" loved":"")+'" type="button" data-heart="'+p.id+'" aria-label="Save '+esc(p.name)+' to favourites" aria-pressed="'+!!loved[p.id]+'">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 20.5S3.5 15.5 3.5 9.3A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.5 3.3c0 6.2-8.5 11.2-8.5 11.2z"/></svg></button></div>' +
    '<div class="card-body">' +
      '<span class="card-cat" style="color:'+catColor(p.cat)+'">'+esc(catName(p.cat))+'</span>' +
      '<h3>'+esc(p.name)+'</h3>' +
      '<p class="card-fabric">'+esc(p.fabric)+'</p>' +
      '<div class="price-row"><span class="price">'+money(p.price)+'</span>'+old+'</div>' +
      '<div class="size-row"><span>Size:</span>'+sizeButtons(p)+'</div>' +
      '<div class="add-btn"><button type="button" data-add="'+p.id+'">' +
        '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h15l-1.5 9h-12z"/><path d="M6 7L5 3H2"/><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/></svg>' +
        'Add to Cart</button></div>' +
    '</div></article>';
}
function visibleProducts(){
  var list = PRODUCTS.filter(function(p){
    if(state.cat!=="all" && p.cat!==state.cat) return false;
    if(state.tab==="new" && !p.isNew) return false;
    if(state.tab==="sale" && !p.old) return false;
    if(state.q){
      var hay = (p.name+" "+catName(p.cat)+" "+p.fabric).toLowerCase();
      if(hay.indexOf(state.q)===-1) return false;
    }
    return true;
  });
  if(state.sort==="low") list.sort(function(a,b){return a.price-b.price;});
  if(state.sort==="high") list.sort(function(a,b){return b.price-a.price;});
  if(state.sort==="name") list.sort(function(a,b){return a.name.localeCompare(b.name);});
  return list;
}
function renderShop(){
  var list = visibleProducts();
  var label = state.tab==="new" ? "new arrivals" : state.tab==="sale" ? "sale styles" : "styles";
  var catLabel = state.cat==="all" ? "all collections" : catName(state.cat);
  $("resultLine").innerHTML = "Showing <b>"+list.length+"</b> "+label+" in <b>"+esc(catLabel)+"</b>" +
    (state.q ? ' matching “<b>'+esc(state.q)+'</b>”' : "") + " · sample prices";
  $("productGrid").innerHTML = list.length ? list.map(cardHTML).join("") :
    '<div class="empty"><h3>Kuch nahi mila</h3><p>No styles match that search. Try a different word or clear the filters.</p>' +
    '<button class="btn btn-coral" type="button" id="clearFilters">Clear Filters</button></div>';
  var cf = $("clearFilters");
  if(cf) cf.addEventListener("click", function(){
    state = {cat:"all", tab:"all", q:"", sort:"featured"};
    $("searchInput").value=""; $("sortSelect").value="featured"; syncTools(); renderShop();
  });
}
function syncTools(){
  document.querySelectorAll("[data-tab]").forEach(function(b){
    var on = b.getAttribute("data-tab")===state.tab;
    b.classList.toggle("active", on); b.setAttribute("aria-selected", on);
  });
  document.querySelectorAll("[data-chip]").forEach(function(b){
    b.classList.toggle("active", b.getAttribute("data-chip")===state.cat);
  });
}
function gotoShop(){ document.getElementById("shop").scrollIntoView({behavior:"smooth"}); }

document.querySelectorAll("[data-tab]").forEach(function(b){
  b.addEventListener("click", function(){ state.tab = b.getAttribute("data-tab"); syncTools(); renderShop(); });
});
document.querySelectorAll("[data-goto-tab]").forEach(function(b){
  b.addEventListener("click", function(){ state.tab = b.getAttribute("data-goto-tab"); syncTools(); renderShop(); gotoShop(); });
});
$("catChips").addEventListener("click", function(e){
  var chip = e.target.closest("[data-chip]"); if(!chip) return;
  state.cat = chip.getAttribute("data-chip"); syncTools(); renderShop();
});
document.addEventListener("click", function(e){
  var c = e.target.closest("[data-cat]");
  if(c){ state.cat = c.getAttribute("data-cat"); state.tab = "all"; syncTools(); renderShop(); gotoShop(); }
});
$("searchInput").addEventListener("input", function(){ state.q = this.value.trim().toLowerCase(); renderShop(); });
$("sortSelect").addEventListener("change", function(){ state.sort = this.value; renderShop(); });

/* toast */
var toastTimer = null;
function toast(msg){
  var t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2600);
}

/* cart */
var cart = []; /* {id, size, qty} */
function productById(id){ for(var i=0;i<PRODUCTS.length;i++) if(PRODUCTS[i].id===id) return PRODUCTS[i]; return null; }
function cartCount(){ return cart.reduce(function(s,i){return s+i.qty;},0); }
function cartSubtotal(){ return cart.reduce(function(s,i){return s + productById(i.id).price*i.qty;},0); }
function deliveryFee(){ if(!cart.length) return 0; return cartSubtotal()>=FREE_OVER ? 0 : DELIVERY_FEE; }

function addToCart(id, size, qty){
  qty = qty || 1;
  var found = null;
  cart.forEach(function(i){ if(i.id===id && i.size===size) found = i; });
  if(found) found.qty += qty; else cart.push({id:id, size:size, qty:qty});
  renderCart();
  var badge = $("cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  toast(productById(id).name + " (" + size + ") added to cart");
}
function renderCart(){
  var n = cartCount(), sub = cartSubtotal(), fee = deliveryFee();
  $("cartCount").textContent = n;
  $("drawerCount").textContent = n ? "("+n+")" : "";
  var pct = Math.min(100, Math.round(sub/FREE_OVER*100));
  $("freeFill").style.width = pct + "%";
  $("freeMsg").innerHTML = !cart.length
    ? "Free delivery on orders over <b>"+money(FREE_OVER)+"</b>"
    : (fee===0 ? "Mubarak! Your order gets <b>FREE delivery</b>"
               : "Add <b>"+money(FREE_OVER-sub)+"</b> more for free delivery");
  if(!cart.length){
    $("cartItems").innerHTML = '<div class="cart-empty"><span class="big" aria-hidden="true">✿</span>' +
      '<h4>Your cart is empty</h4><p>Add some rang to it — lawn, festive, abaya, kurta, kids or western.</p>' +
      '<button class="btn btn-coral" type="button" id="emptyShopBtn">Start Shopping</button></div>';
    var b = $("emptyShopBtn");
    if(b) b.addEventListener("click", function(){ closeDrawer(); gotoShop(); });
  } else {
    $("cartItems").innerHTML = cart.map(function(i, idx){
      var p = productById(i.id);
      return '<div class="cart-item"><img src="'+p.img+'" alt="'+esc(p.alt)+'"><div>' +
        '<h4>'+esc(p.name)+'</h4>' +
        '<div class="meta">'+esc(catName(p.cat))+' · Size '+i.size+' · '+money(p.price)+' each</div>' +
        '<div class="line-price">'+money(p.price*i.qty)+'</div>' +
        '<div class="qty-row">' +
          '<button class="qty-btn" type="button" data-dec="'+idx+'" aria-label="Decrease quantity">−</button>' +
          '<span class="qty-num" aria-label="Quantity">'+i.qty+'</span>' +
          '<button class="qty-btn" type="button" data-inc="'+idx+'" aria-label="Increase quantity">+</button>' +
          '<button class="remove-btn" type="button" data-remove="'+idx+'">Remove</button>' +
        '</div></div></div>';
    }).join("");
  }
  $("subTotal").textContent = money(sub);
  $("deliveryFee").innerHTML = !cart.length ? "—" : (fee===0 ? '<span class="free">FREE</span>' : money(fee));
  $("grandTotal").textContent = money(sub+fee);
  $("checkoutBtn").disabled = !cart.length;
  $("checkoutBtn").style.opacity = cart.length ? "1" : ".45";
}
$("cartItems").addEventListener("click", function(e){
  var inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
  if(inc){ cart[+inc.getAttribute("data-inc")].qty++; renderCart(); }
  if(dec){ var i=+dec.getAttribute("data-dec"); cart[i].qty--; if(cart[i].qty<1) cart.splice(i,1); renderCart(); }
  if(rem){ cart.splice(+rem.getAttribute("data-remove"),1); renderCart(); toast("Removed from cart"); }
});

/* drawer + modals */
function lock(v){ document.body.classList.toggle("locked", v); }
function openDrawer(){
  $("cartDrawer").classList.add("open"); $("cartDrawer").setAttribute("aria-hidden","false");
  $("overlay").classList.add("show"); lock(true);
}
function closeDrawer(){
  $("cartDrawer").classList.remove("open"); $("cartDrawer").setAttribute("aria-hidden","true");
  if(!document.querySelector(".modal.open")){ $("overlay").classList.remove("show"); lock(false); }
}
$("openCart").addEventListener("click", openDrawer);
$("closeCart").addEventListener("click", closeDrawer);
$("overlay").addEventListener("click", function(){ closeDrawer(); closeModals(); });
function openModal(id){ $(id).classList.add("open"); $("overlay").classList.add("show"); lock(true); }
function closeModals(){
  document.querySelectorAll(".modal.open").forEach(function(m){ m.classList.remove("open"); });
  if(!$("cartDrawer").classList.contains("open")){ $("overlay").classList.remove("show"); lock(false); }
}
document.querySelectorAll("[data-close]").forEach(function(b){ b.addEventListener("click", closeModals); });
document.querySelectorAll(".modal").forEach(function(m){
  m.addEventListener("click", function(e){ if(e.target===m) closeModals(); });
});
document.addEventListener("keydown", function(e){
  if(e.key==="Escape"){ closeModals(); closeDrawer(); }
  if($("lightbox").classList.contains("open")){
    if(e.key==="ArrowRight") stepLook(1);
    if(e.key==="ArrowLeft") stepLook(-1);
  }
});
$("openSizeGuide").addEventListener("click", function(){ openModal("sizeModal"); });

/* product grid actions */
$("productGrid").addEventListener("click", function(e){
  var sizeBtn = e.target.closest("[data-size]");
  if(sizeBtn){
    selectedSize[+sizeBtn.getAttribute("data-pid")] = sizeBtn.getAttribute("data-size");
    renderShop(); return;
  }
  var heart = e.target.closest("[data-heart]");
  if(heart){
    var hid = +heart.getAttribute("data-heart");
    loved[hid] = !loved[hid]; renderShop();
    toast(loved[hid] ? "Saved to favourites" : "Removed from favourites");
    return;
  }
  var add = e.target.closest("[data-add]");
  if(add){ var aid = +add.getAttribute("data-add"); addToCart(aid, selectedSize[aid], 1); return; }
  var quick = e.target.closest("[data-quick]");
  if(quick) openQuick(+quick.getAttribute("data-quick"));
});

/* quick view */
var qvQty = 1, qvId = null;
function openQuick(id){
  var p = productById(id); qvId = id; qvQty = 1;
  var badge = p.old ? '<span class="badge badge-sale">SALE −'+offPct(p)+'%</span>' : (p.isNew ? '<span class="badge badge-new">NEW ARRIVAL</span>' : "");
  var old = p.old ? '<span class="old-price">'+money(p.old)+'</span><span class="save">Save '+money(p.old-p.price)+'</span>' : "";
  $("qvContent").innerHTML =
    '<div class="qv-media" style="position:relative"><img src="'+p.img+'" alt="'+esc(p.alt)+'">'+badge+'</div>' +
    '<div class="qv-body">' +
      '<span class="card-cat" style="color:'+catColor(p.cat)+'">'+esc(catName(p.cat))+'</span>' +
      '<h3>'+esc(p.name)+'</h3>' +
      '<div class="price-row"><span class="price" style="font-size:1.6rem">'+money(p.price)+'</span>'+old+'</div>' +
      '<p class="desc">'+esc(p.desc)+'</p>' +
      '<div class="size-row" id="qvSizes"><span>Size:</span>'+sizeButtons(p)+'</div>' +
      '<div class="qty-row" style="margin-top:16px"><span style="font-weight:700;color:var(--muted)">Qty:</span>' +
        '<button class="qty-btn" type="button" id="qvDec" aria-label="Decrease quantity">−</button>' +
        '<span class="qty-num" id="qvQtyNum">1</span>' +
        '<button class="qty-btn" type="button" id="qvInc" aria-label="Increase quantity">+</button></div>' +
      '<div class="qv-facts">' +
        '<div><span>Fabric</span><b style="text-align:right;max-width:62%">'+esc(p.fabric)+'</b></div>' +
        '<div><span>Delivery</span><b>Free over '+money(FREE_OVER)+'</b></div>' +
        '<div><span>Payment</span><b>COD / JazzCash / EasyPaisa</b></div>' +
        '<div><span>Exchange</span><b>Size exchange in 7 days</b></div>' +
      '</div>' +
      '<button class="btn btn-coral" type="button" id="qvAdd" style="width:100%;justify-content:center">Add to Cart — <span id="qvTotal">'+money(p.price)+'</span></button>' +
      '<p style="text-align:center;color:var(--muted);font-size:.87rem;margin:12px 0 0">Sample price — demo store</p>' +
    '</div>';
  openModal("quickModal");
  $("qvSizes").addEventListener("click", function(e){
    var b = e.target.closest("[data-size]"); if(!b) return;
    selectedSize[qvId] = b.getAttribute("data-size");
    $("qvSizes").innerHTML = '<span>Size:</span>' + sizeButtons(productById(qvId));
    renderShop();
  });
  function syncQv(){ $("qvQtyNum").textContent = qvQty; $("qvTotal").textContent = money(productById(qvId).price*qvQty); }
  $("qvInc").addEventListener("click", function(){ qvQty = Math.min(10, qvQty+1); syncQv(); });
  $("qvDec").addEventListener("click", function(){ qvQty = Math.max(1, qvQty-1); syncQv(); });
  $("qvAdd").addEventListener("click", function(){
    addToCart(qvId, selectedSize[qvId], qvQty);
    closeModals(); openDrawer();
  });
}

/* lookbook lightbox */
var lookIdx = 0;
function showLook(i){
  lookIdx = (i + LOOKS.length) % LOOKS.length;
  var l = LOOKS[lookIdx];
  $("lbImg").src = l.img; $("lbImg").alt = l.alt;
  $("lbTitle").textContent = l.title;
  $("lbSub").textContent = l.sub + "  ·  " + (lookIdx+1) + " / " + LOOKS.length;
}
function stepLook(d){ showLook(lookIdx + d); }
$("lookGrid").addEventListener("click", function(e){
  var b = e.target.closest("[data-look]"); if(!b) return;
  showLook(+b.getAttribute("data-look")); openModal("lightbox");
});
$("lbNext").addEventListener("click", function(){ stepLook(1); });
$("lbPrev").addEventListener("click", function(){ stepLook(-1); });

/* checkout */
function renderSummary(){
  var sub = cartSubtotal(), fee = deliveryFee();
  var rows = cart.map(function(i){
    var p = productById(i.id);
    return '<div class="row"><span>'+esc(p.name)+' ('+i.size+') × '+i.qty+'</span><span>'+money(p.price*i.qty)+'</span></div>';
  }).join("");
  $("orderSummary").innerHTML = "<h4>Order Summary</h4>" + rows +
    '<div class="row"><span>Subtotal</span><span>'+money(sub)+'</span></div>' +
    '<div class="row"><span>Delivery</span><span>'+(fee===0?"FREE":money(fee))+'</span></div>' +
    '<div class="row grand"><span>Total</span><span>'+money(sub+fee)+'</span></div>';
}
$("checkoutBtn").addEventListener("click", function(){
  if(!cart.length) return;
  closeDrawer(); renderSummary();
  $("orderReady").classList.remove("show");
  $("formError").classList.remove("show");
  openModal("checkoutModal");
});
$("checkoutForm").addEventListener("submit", function(e){
  e.preventDefault();
  var name = $("fName").value.trim(), phone = $("fPhone").value.trim(),
      addr = $("fAddress").value.trim(), notes = $("fNotes").value.trim();
  var pay = document.querySelector('input[name="pay"]:checked').value;
  var err = "";
  if(name.length < 2) err = "Please enter your name.";
  else if(phone.replace(/\D/g,"").length < 10) err = "Please enter a valid mobile number (at least 10 digits).";
  else if(addr.length < 8) err = "Please enter your full delivery address.";
  else if(!cart.length) err = "Your cart is empty — add a style first.";
  if(err){
    var fe = $("formError"); fe.textContent = err; fe.classList.add("show");
    fe.scrollIntoView({behavior:"smooth", block:"center"});
    return;
  }
  $("formError").classList.remove("show");
  var sub = cartSubtotal(), fee = deliveryFee();
  var lines = ["Assalam-o-Alaikum Rang Boutique! I want to order:", ""];
  cart.forEach(function(i, n){
    var p = productById(i.id);
    lines.push((n+1) + ". " + p.name + " — Size " + i.size + " × " + i.qty + " = " + money(p.price*i.qty));
  });
  lines.push("", "Subtotal: " + money(sub));
  lines.push("Delivery: " + (fee===0 ? "FREE" : money(fee)));
  lines.push("Total: " + money(sub+fee));
  lines.push("Payment: " + pay);
  lines.push("", "Name: " + name, "Phone: " + phone, "Address: " + addr);
  if(notes) lines.push("Notes: " + notes);
  var msg = lines.join("\n");
  $("orderText").textContent = msg;
  $("waOrderLink").href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
  var ready = $("orderReady"); ready.classList.add("show");
  ready.scrollIntoView({behavior:"smooth", block:"center"});
  toast("Order prepared — send it on WhatsApp to confirm");
});
$("copyOrder").addEventListener("click", function(){
  var text = $("orderText").textContent;
  function done(){ toast("Order copied — paste it anywhere"); }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
  } else fallback();
  function fallback(){
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); done(); }catch(e){ toast("Copy nahi ho saka — message select karke copy karein"); }
    document.body.removeChild(ta);
  }
});

/* reveal on scroll */
var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function(entries){
  entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
},{threshold:.12}) : null;
document.querySelectorAll(".reveal").forEach(function(el){
  if(io) io.observe(el); else el.classList.add("in");
});

renderShop();
renderCart();
})();
