// Fictional product concepts. Confirm recipes and allergens before publication.
const products = [
  pastry("almond","Almond Cloud",145,110,"Almond cream croissant",
    "Vanilla cream spills over golden butter layers beneath a shower of toasted almonds.",
    "Almonds, vanilla, cream, icing sugar","Almonds","Pair with a short espresso."),
  pastry("blueberry","Blueberry Sun",135,105,"Blueberry lemon Danish",
    "Bright lemon zest cuts through the custard, with a burst of fresh blueberry in each bite.",
    "Blueberries, lemon, vanilla, cream","","Serve with iced Earl Grey."),
  pastry("pistachio","Pistachio Silk",155,100,"Pistachio croissant",
    "A smooth pistachio centre meets a crisp shell scattered with chopped nuts.",
    "Pistachios, cream, icing sugar","Pistachios","Try with an oat latte."),
  pastry("strawberry","Berry Blush",135,110,"Strawberry custard Danish",
    "Ripe strawberries and a sprig of mint sit on vanilla custard in a ring of flaky pastry.",
    "Strawberries, mint, vanilla, cream","","Enjoy with a pot of mint tea."),
  pastry("hazelnut","Hazelnut Noir",145,105,"Chocolate hazelnut croissant",
    "Roasted hazelnuts crunch through a dark chocolate drizzle and a soft praline centre.",
    "Hazelnuts, dark chocolate, cream","Hazelnuts","Pair with black coffee."),
  pastry("rouge","Rouge Ribbon",125,85,"Raspberry stripe croissant",
    "Scarlet ribbons of dough wrap around a tart raspberry preserve.",
    "Raspberries, beetroot powder, lemon","","Enjoy with a white coffee."),
  pastry("berry-bar","Berry Baton",135,100,"Mixed berry cream Danish",
    "A row of blackberries, currants and blueberries runs along a slender vanilla pastry.",
    "Mixed berries, vanilla, cream","","Try with a chilled jasmine tea."),
  pastry("spiral","Pecan Swirl",110,95,"Cinnamon pecan roll",
    "Toasted pecan pieces and cinnamon sugar wind through every turn of the pastry.",
    "Pecans, cinnamon, brown sugar","Pecans","Warm gently and serve with coffee."),
  pastry("pain-chocolat","Golden Bars",105,85,"Pain au chocolat",
    "Two batons of dark chocolate melt into the middle of crisp, buttery folds.",
    "Dark chocolate","","Warm until the chocolate softens."),
  pastry("noir","Cocoa Velvet",125,90,"Double chocolate pastry",
    "Deep cocoa dough hides a smooth chocolate centre under four milk chocolate drops.",
    "Cocoa, dark chocolate, milk chocolate","","Serve with a glass of cold milk."),
  pastry("pinwheel","Berry Bloom",140,105,"Forest fruit pinwheel",
    "Four folded corners frame a spoonful of custard and a handful of tart woodland berries.",
    "Raspberries, blueberries, currants, blackberries, vanilla","","Serve with a lemon tea."),
  pastry("apple","Apple Lattice",115,100,"Caramel apple turnover",
    "A golden lattice reveals slow-cooked apple with a hint of cinnamon.",
    "Apples, brown sugar, cinnamon, lemon","","Add a spoonful of crème fraîche."),
  pastry("eclair","Midnight Éclair",130,80,"Dark chocolate éclair",
    "Light choux pastry holds a bittersweet chocolate cream under a glossy cocoa glaze.",
    "Dark chocolate, cocoa, cream, edible gold leaf","","Serve chilled with espresso."),
  pastry("brulee","Vanilla Brûlée",120,90,"Vanilla custard crown",
    "A caramelised custard centre is cradled by a ring of buttery pastry dusted with sugar.",
    "Vanilla, cream, icing sugar","","Try with unsweetened tea."),
  pastry("raspberry","Raspberry Kiss",135,100,"Raspberry vanilla Danish",
    "Fresh raspberries bring a tart finish to a soft pool of vanilla cream.",
    "Raspberries, vanilla, cream, icing sugar","","Serve with a flat white."),
  pastry("palmier","Sugar Heart",85,65,"Caramelised palmier",
    "Twin curls of puff pastry bake into a delicate heart with crisp caramel edges.",
    "Cane sugar, vanilla","","Dip the tip in coffee."),
  pastry("jam","Ruby Almond",125,95,"Almond and jam Danish",
    "Flaked almonds frame a ruby centre of raspberry jam and almond cream.",
    "Almonds, raspberry jam, vanilla","Almonds","Pair with a cappuccino."),
  pastry("chouquette","Pearl Puff",55,35,"Pearl sugar chouquette",
    "A hollow choux puff with a tender shell and crunchy pearls of sugar.",
    "Pearl sugar","","Serve with hot chocolate."),
  pastry("cinnamon","Cinnamon Snow",110,100,"Glazed cinnamon bun",
    "Soft layers of cinnamon and brown sugar finished with vanilla icing.",
    "Cinnamon, brown sugar, vanilla, icing sugar","","Serve slightly warm."),
  {
    id: "croissant",
    name: "Butter Croissant", shortDescription: "Crisp edges, soft buttery layers",
    description: "The tips break into delicate flakes. Pull the croissant apart and the scent of French butter rises from the soft centre. Try the first bite on its own, then take a sip of black coffee.",
    price: 85, size: "70 g each",
    ingredients: "T55 wheat flour, French butter (84% milk fat), milk, yeast, sugar and salt",
    allergens: "Wheat and milk",
    idea: "Ham and Gruyère croissant",
    method: "Slice lengthwise, spread with a little Dijon mustard and layer with ham and Gruyère. Bake until the cheese begins to melt.",
    images: [
      { src: "assets/menu/croissant.webp", alt: "Golden butter croissant" },
      { src: "assets/croissant-detail.webp", alt: "A croissant torn in half to reveal its delicate layers" }
    ]
  },
  {
    id: "sourdough",
    name: "Country Sourdough", shortDescription: "A chewy crumb and a gentle tang",
    description: "A long, slow rise with our own starter gives this loaf a mild tang beneath its thick, crackling crust. Cut a generous slice and toast it until the edges turn golden.",
    price: 145, size: "450 g per loaf",
    ingredients: "Wheat flour, water, salt and sourdough starter",
    allergens: "Wheat",
    idea: "Mushroom and thyme toast",
    method: "Toast a thick slice of sourdough. Cook mushrooms in butter with fresh thyme, spoon them over the toast and finish with cracked black pepper.",
    images: [
      { src: "assets/menu/sourdough.webp", alt: "Flour-dusted country sourdough loaf" },
      { src: "assets/sourdough-detail.webp", alt: "Close-up of the sourdough crust and open crumb" }
    ]
  },
  {
    id: "pear-pie", nameParts: ["Pear","Custard Tart"],
    name: "Pear Custard Tart", shortDescription: "Juicy pears, silky custard and a crisp base",
    description: "We fan thin slices of ripe pear over the custard so that every forkful brings together tender fruit, smooth custard and a crumbly butter crust.",
    price: 115, size: "110 g each",
    ingredients: "Pears, wheat flour, butter, eggs, milk and sugar",
    allergens: "Wheat, eggs and milk",
    idea: "Pear tart with fresh cream",
    method: "Serve the warm tart with lightly whipped cream. Grate lemon zest over the cream and scatter toasted almonds on top.",
    images: [
      { src: "assets/menu/pear-pie.webp", alt: "Round pear tart with fanned pear slices" },
      { src: "assets/pear-pie-detail.webp", alt: "A slice of tart showing the crust, custard and pears" }
    ]
  }
];
function pastry(id,name,price,grams,shortDescription,description,extras,nuts,method) {
  const yeast = ["eclair","chouquette","palmier","apple"].includes(id) ? "" : ", yeast";
  return {
    id,name,price,size:grams+" g each",shortDescription,description,
    ingredients:"Wheat flour, butter, milk, eggs, sugar, salt"+yeast+", "+extras.toLowerCase(),
    allergens:"Wheat, milk, eggs"+(nuts ? ", "+nuts.toLowerCase() : ""), method,
    images:[{src:"assets/menu/"+id+".webp",alt:shortDescription}]
  };
}
const money = value => "THB " + value.toLocaleString("en-GB");
const priceLabel = product => money(product.price) + " · " + product.size;
const productGrid = document.querySelector("#product-grid");
const dialog = document.querySelector("#product-dialog");
const dialogImage = new Image();
dialogImage.id = "dialog-image";
const dialogThumbs = document.querySelector("#dialog-thumbs");
const dialogCounter = document.querySelector("#dialog-counter");
const dialogTitle = document.querySelector("#dialog-title");
const dialogPrice = document.querySelector("#dialog-price");
const dialogDescription = document.querySelector("#dialog-description");
const dialogNote = document.querySelector("#dialog-note");
const closeDialogButton = document.querySelector("[data-close-dialog]");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

let activeProduct = null;
let activeImageIndex = 0;
let lastFocusedElement = null;

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

// Row-major positions in the transparent 4 × 4 ingredient sheet.
const garnishTiles = [
  "almond", "slice", "blueberry", "lemon",
  "pistachio", "strawberry", "hazelnut", "chocolate",
  "raspberry", "cherries", "pecan", "cinnamon",
  "apple", "butter", "wheat", "pear"
];
const garnishes = {
  almond: ["almond", "slice", "slice"],
  blueberry: ["blueberry", "lemon", "blueberry"],
  pistachio: ["pistachio"],
  strawberry: ["strawberry", "strawberry", "butter"],
  hazelnut: ["hazelnut", "chocolate"],
  rouge: ["raspberry", "lemon"],
  "berry-bar": ["cherries", "blueberry", "raspberry"],
  spiral: ["pecan", "cinnamon"],
  "pain-chocolat": ["chocolate", "butter"],
  noir: ["chocolate"],
  pinwheel: ["raspberry", "blueberry", "cherries"],
  apple: ["apple", "cinnamon", "lemon"],
  eclair: ["chocolate", "chocolate", "butter"],
  brulee: ["butter", "wheat"],
  raspberry: ["raspberry"],
  palmier: ["butter", "wheat"],
  jam: ["raspberry", "slice", "almond"],
  chouquette: ["wheat", "butter"],
  cinnamon: ["cinnamon", "butter"],
  croissant: ["butter", "wheat"],
  sourdough: ["wheat"],
  "pear-pie": ["pear", "butter", "pear"]
};

function garnishFrame(frame, product) {
  const choices = garnishes[product.id] || ["wheat"];
  for (let i=0; i<6; i++) {
    const tile = garnishTiles.indexOf(choices[i % choices.length]);
    const piece = createElement("span", "garnish");
    piece.setAttribute("aria-hidden", "true");
    piece.style.backgroundPosition = (tile%4)*100/3 + "% " + Math.floor(tile/4)*100/3 + "%";
    frame.append(piece);
  }
}

function createProductCard(product, index) {
  const item = createElement("article", "product-card");
  const card = createElement("button", "product-details");
  card.type = "button";
  card.dataset.productId = product.id;
  card.setAttribute("aria-haspopup", "dialog");
  card.setAttribute("aria-label", `View details for ${product.name}`);

  const imageFrame = createElement("span", "product-card__image");
  const image = document.createElement("img");
  image.src = product.images[0].src;
  image.alt = product.images[0].alt;
  image.loading = "lazy";
  image.decoding = "async";
  garnishFrame(imageFrame, product);
  imageFrame.append(image);

  item.style.setProperty("--index", index % 3);

  const body = createElement("span", "product-card__body");
  const name = createElement("span", "product-card__name", product.name);
  const ingredients = createElement("p", "product-ingredients");
  ingredients.append(createElement("strong", "", "Ingredients "), product.ingredients);
  const arrow = document.querySelector(".cta svg").cloneNode(true);
  body.append(name, createElement("span", "product-kind", product.shortDescription), createElement("span", "product-price", priceLabel(product)), arrow);
  card.append(imageFrame, body);
  card.addEventListener("click", () => openProduct(product.id, card));
  item.append(card, ingredients);
  return item;
}

function setActiveImage(index) {
  if (!activeProduct) return;

  activeImageIndex = (index + activeProduct.images.length) % activeProduct.images.length;
  const activeImage = activeProduct.images[activeImageIndex];
  dialogImage.src = activeImage.src;
  dialogImage.alt = activeImage.alt;
  if (!dialogImage.isConnected) dialogThumbs.before(dialogImage);
  revealImage(dialogImage);
  dialogCounter.textContent = `${String(activeImageIndex + 1).padStart(2, "0")} / ${String(activeProduct.images.length).padStart(2, "0")}`;

  dialogThumbs.querySelectorAll(".dialog__thumb").forEach((thumb, thumbIndex) => {
    const isActive = thumbIndex === activeImageIndex;
    thumb.classList.toggle("is-active", isActive);
    thumb.setAttribute("aria-current", isActive ? "true" : "false");
  });
}

function populateDialog(product) {
  activeProduct = product;
  activeImageIndex = 0;
  dialogTitle.textContent = product.name;
  dialogPrice.textContent = priceLabel(product);
  document.querySelector("#dialog-ingredients").textContent = "Ingredients · " + product.ingredients;
  document.querySelector("#dialog-allergens").textContent = "Allergens · " + product.allergens + " (shared kitchen)";
  document.querySelector("#dialog-idea").textContent = "Serving idea · " + (product.idea ? product.idea + " — " : "") + product.method;
  dialogThumbs.hidden = dialogCounter.hidden = product.images.length < 2;
  dialogDescription.textContent = product.description;
  document.querySelector("#dialog-short").textContent = product.shortDescription;
  dialogNote.textContent = "Recipes and prices are illustrative.";

  const thumbnails = dialogThumbs.hidden ? [] : product.images.map((image, index) => {
    const thumbnail = createElement("button", `dialog__thumb${index === 0 ? " is-active" : ""}`);
    thumbnail.type = "button";
    thumbnail.setAttribute("aria-label", `View photo ${index + 1}`);
    thumbnail.setAttribute("aria-current", index === 0 ? "true" : "false");
    const thumbnailImage = document.createElement("img");
    thumbnailImage.src = image.src;
    thumbnailImage.alt = "";
    thumbnailImage.loading = "lazy";
    thumbnailImage.decoding = "async";
    thumbnail.append(thumbnailImage);
    thumbnail.addEventListener("click", () => setActiveImage(index));
    return thumbnail;
  });

  dialogThumbs.replaceChildren(...thumbnails);
  setActiveImage(0);
}

function openProduct(productId, trigger) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  lastFocusedElement = trigger;
  populateDialog(product);
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add("dialog-open");
  closeDialogButton.focus();
}

function closeDialog() {
  if (!dialog.open) return;
  dialog.close();
  document.body.classList.remove("dialog-open");
  lastFocusedElement?.focus();
}

function closeMobileNav(restoreFocus = true) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  mobileNav.classList.remove("is-open");
  mobileNav.setAttribute("aria-hidden", "true");
  mobileNav.hidden = true;
  if (restoreFocus) menuToggle.focus();
}

function openMobileNav(focusFirstLink) {
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close menu");
  mobileNav.hidden = false;
  mobileNav.setAttribute("aria-hidden", "false");
  mobileNav.classList.add("is-open");
  if (focusFirstLink) mobileNav.querySelector("a")?.focus();
}

closeDialogButton.addEventListener("click", closeDialog);

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") setActiveImage(activeImageIndex + 1);
  if (event.key === "ArrowLeft") setActiveImage(activeImageIndex - 1);

  if (event.key !== "Tab") return;
  const focusable = dialog.querySelectorAll("button:enabled, a[href]");
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeDialog();
});

dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
});

menuToggle.addEventListener("click", (event) => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  const moveFocus = event.detail === 0; // Keyboard or assistive activation
  if (isOpen) closeMobileNav(moveFocus);
  else openMobileNav(moveFocus);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeMobileNav(false));
});

document.addEventListener("click", (event) => {
  if (!mobileNav.hidden && !mobileNav.contains(event.target) && !menuToggle.contains(event.target)) closeMobileNav(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") closeMobileNav();
});

productGrid.replaceChildren(...products.map(createProductCard));

const root = document.documentElement;
const preference = matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector("header");
let paused = preference.matches;

// Track the visible section even when the URL still points to an earlier anchor.
(() => {
  const links = [...header.querySelectorAll("nav a")];
  const sections = [...mobileNav.querySelectorAll("a")].map(link => document.querySelector(link.hash));
  let active, frame;
  function update() {
    frame = 0;
    const top = header.getBoundingClientRect().bottom;
    const line = top + (innerHeight - top) * .3;
    const current = sections.findLast(section => section.getBoundingClientRect().top <= line);
    if (current === active) return;
    active = current;
    for (const link of links) {
      if (current && link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener("scroll", schedule, {passive:true});
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  const observer = new ResizeObserver(schedule);
  sections.forEach(section => observer.observe(section));
  schedule();
})();

function revealImage(element) {
  if (paused) return;
  element.getAnimations().forEach(animation => animation.cancel());
  element.animate([{ opacity: .35, translate:"0 8px" }, { opacity:1, translate:"0 0" }],
    {duration:440, easing:"cubic-bezier(.22,.7,.25,1)"});
}

header.addEventListener("focusout", event => {
  if (!mobileNav.hidden && !header.contains(event.relatedTarget)) closeMobileNav(false);
});
function syncMotionPreference() {
  paused = preference.matches;
  root.classList.toggle("paused",paused);
  if (paused) document.getAnimations().forEach(effect=>effect.cancel());
  document.dispatchEvent(new Event("motionchange"));
}
preference.addEventListener("change",syncMotionPreference);
syncMotionPreference();

// The pastry wheel and the catalogue share one set of products.
(() => {
  const section = document.querySelector("#products");
  const find = selector => section.querySelector(selector);
  const showcase = find(".showcase");
  const overview = find(".assortment");
  const fan = find(".pastry-fan");
  const scene = find(".menu-scene");
  const wheel = find(".pastry-wheel");
  const toggle = find("#menu-toggle");
  const cycle = find(".cycle");
  const title = find(".pastry-name");
  const count = products.length;
  let current = 0, visible = false, presenting = false, running = !preference.matches, timer;
  const wrap = i => (i + count) % count;
  // Stack all descriptions in one grid cell so wrapping never moves the controls.
  const copy = find(".menu-copy");
  const descriptions = products.map(product => {
    const panel = createElement("div", "menu-panel");
    const recipe = createElement("p", "menu-recipe");
    recipe.append(createElement("strong", "", "Ingredients · "), product.ingredients);
    panel.append(createElement("h4", "", product.shortDescription),
      createElement("p", "menu-description", product.description), recipe);
    copy.append(panel);
    return panel;
  });
  const pieces = products.map((product,i) => {
    const button = createElement("button","menu-piece");
    button.type = "button";
    const img = new Image();
    img.alt = "";
    img.decoding = "async";
    button.append(img);
    button.onclick = () => {
      pause();
      if (current === i) openProduct(product.id, button);
      else show(i, i === wrap(current+1) ? 1 : -1);
    };
    wheel.append(button);
    return button;
  });

  function schedule() {
    clearTimeout(timer);
    if (running && presenting && visible && !showcase.hidden && !document.hidden) {
      timer = setTimeout(() => show(current+1), 6200);
    }
    cycle.setAttribute("aria-label",running ? "Pause slideshow" : "Play slideshow");
    cycle.querySelector("path").setAttribute("d", running ? "M9 5v14M15 5v14" : "M7 4v16l12-8z");
    title.setAttribute("aria-live",running ? "off" : "polite");
  }
  function pause() {
    running=false;
    schedule();
  }
  function show(index,direction=1) {
    const previous=current;
    descriptions[current].classList.remove("current");
    current=wrap(index);
    samples[previous].classList.remove("selected");
    samples[current].classList.add("selected");
    descriptions[current].classList.add("current");
    const product=products[current];
    const [first,second]=product.nameParts || product.name.split(" ");
    title.firstElementChild.textContent=first;
    title.lastElementChild.textContent=second;
    title.style.setProperty("--letters", Math.max(6, first.length, second.length));
    find(".menu-count").textContent=String(current+1).padStart(2,"0")+" / "+count;
    find(".menu-price").textContent=priceLabel(product);
    pieces.forEach((button,i)=>{
      const d=wrap(i-current);
      const side=d>count/2 ? d-count : d;
      const pos=Math.max(-2,Math.min(2,side));
      if(Math.abs(side)<=2 && !button.firstChild.hasAttribute("src"))button.firstChild.src=products[i].images[0].src;
      if(button.dataset.pos===String(pos))return;
      button.dataset.pos=pos;
      button.inert=Math.abs(pos)>1;
      button.tabIndex=pos===0 ? 0 : -1;
      button.setAttribute("aria-label",(pos===0 ? "View details for " : "Show ")+products[i].name);
    });
    measureFlight();
    if (!preference.matches && presenting && visible && previous!==current) {
      find(".menu-flakes").querySelectorAll("i").forEach((flake,i)=>{
        flake.animate([
          {translate:"0 0",opacity:1},
          {translate:"0 -4rem",opacity:0,offset:.32},
          {translate:"0 5rem",opacity:0,offset:.34},
          {translate:"0 0",opacity:1}
        ],{duration:1000,delay:i*45,easing:"ease-in-out"});
      });
      pieces[current].animate([{translate:"-50% -50%"},{translate:"-50% -35%",offset:.42},{translate:"-50% -50%"}],{duration:960,easing:"ease-in-out"});
      [title.firstElementChild,title.lastElementChild,copy,find(".menu-price")].forEach((el,i)=>{
        el.getAnimations().forEach(animation=>animation.cancel());
        el.animate([{opacity:0,transform:"translateY("+(i===0?-35*direction:i===1?30*direction:0)+"px)"},{opacity:1,transform:"none"}],
          {duration:650,delay:i*55,easing:"cubic-bezier(.22,.78,.2,1)",fill:"backwards"});
      });
    }
    schedule();
  }
  function move(direction){
    pause();
    const focused=wheel.contains(document.activeElement);
    show(current+direction,direction);
    if(focused)pieces[current].focus({preventScroll:true});
  }
  find(".next").onclick=()=>move(1);
  find(".back").onclick=()=>move(-1);
  find(".menu-details").onclick=event=>{pause();openProduct(products[current].id,event.currentTarget)};
  cycle.onclick=()=>{running=!running;schedule()};
  showcase.addEventListener("keydown",event=>{
    if (["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(event.key)){
      event.preventDefault();
      move(event.key==="ArrowRight" || event.key==="ArrowDown" ? 1 : -1);
    }
  });
  showcase.addEventListener("focusin",event=>{
    if(event.target!==cycle && event.target.matches(":focus-visible"))pause();
  });
  let startX, startY;
  wheel.addEventListener("touchstart",e=>{
    startX=e.touches[0].clientX;
    startY=e.touches[0].clientY;
  },{passive:true});
  wheel.addEventListener("touchend",e=>{
    const dx=e.changedTouches[0].clientX-startX;
    const dy=e.changedTouches[0].clientY-startY;
    if(Math.abs(dx)>Math.max(42,Math.abs(dy)*1.4))move(dx<0?1:-1);
  },{passive:true});
  // Keep the opening spread and the single-product view in the same viewport.
  const samples = products.map((product,index)=>{
    const button=createElement("button","sample");
    button.type="button";
    button.title=product.name;
    button.setAttribute("aria-label","Explore "+product.name);
    const image=new Image();
    image.alt="";
    image.loading="lazy";
    image.src=product.images[0].src;
    button.append(image);
    button.onclick=()=>{
      pause();
      show(index);
      enterSlider(true);
    };
    fan.append(button);
    return button;
  });
  const compact=matchMedia("(max-width: 700px)");
  function arrange(){
    const rows=compact.matches ? 5 : 3;
    let start=0;
    for(let row=0;row<rows;row++){
      const end=Math.round(count*(row+1)/rows);
      const length=end-start;
      for(let i=start;i<end;i++){
        const u=(i-start+.5)/length;
        const side=2*u-1;
        const style=samples[i].style;
        style.left=u*100+"%";
        style.top=(row+.38+.28*side*side)*100/rows+"%";
        style.width=96/length+"%";
        style.height=92/rows+"%";
        style.setProperty("--tilt",side*20+"deg");
        style.setProperty("--out-x",side*22+"vw");
        style.setProperty("--out-y",((row+.5)/rows-.5)*32+"svh");
      }
      start=end;
    }
    measureFlight();
  }
  function measureFlight(){
    if(!productGrid.hidden)return;
    const sample=samples[current];
    const from=fan.getBoundingClientRect(), to=wheel.getBoundingClientRect();
    const image=sample.firstChild;
    const ratio=image.naturalWidth/image.naturalHeight || 1;
    const fit=el=>Math.min(el.offsetWidth,el.offsetHeight*ratio);
    sample.style.setProperty("--dx",to.left+to.width/2-from.left-sample.offsetLeft+"px");
    sample.style.setProperty("--dy",to.top+to.height/2-from.top-sample.offsetTop+"px");
    sample.style.setProperty("--grow",fit(pieces[current])/Math.max(1,fit(sample))-1);
  }
  let progress=-1, request=0, focusSlide=false;
  function syncScene(){
    request=0;
    if(!productGrid.hidden)return;
    const range=section.offsetHeight-scene.offsetHeight;
    const raw=(header.offsetHeight-section.getBoundingClientRect().top)/Math.max(1,range);
    const t=preference.matches ? Number(raw>=.5) : Math.max(0,Math.min(1,(raw-.1)/.78));
    const next=t*t*(3-2*t);
    if(progress===next)return;
    progress=next;
    const active=progress>=.77;
    overview.inert=progress>.3;
    showcase.inert=!active;
    scene.style.setProperty("--spread",Math.max(0,1-progress*2.1));
    scene.style.setProperty("--travel",Math.min(1,progress/.72));
    scene.style.setProperty("--single",Math.max(0,(progress-.72)/.28));
    if(presenting!==active){
      presenting=active;
      schedule();
      if(active && focusSlide) {
        pieces[current].focus({preventScroll:true});
        focusSlide=false;
      }
    }
  }
  function queueScene(){
    if(!request)request=requestAnimationFrame(syncScene);
  }
  function enterSlider(focus){
    focusSlide=focus;
    const distance=section.offsetHeight-scene.offsetHeight;
    window.scrollBy({top:section.getBoundingClientRect().top-header.offsetHeight+distance,
      behavior:preference.matches?"instant":"smooth"});
  }
  find(".explore-pastries").onclick=()=>enterSlider(true);
  compact.addEventListener("change",arrange);
  arrange();
  window.addEventListener("scroll",queueScene,{passive:true});
  new ResizeObserver(()=>{measureFlight();queueScene()}).observe(scene);
  fan.addEventListener("load",event=>{
    if(event.target===samples[current].firstChild)measureFlight();
  },true);
  syncScene();

  toggle.onclick=()=>{
    pause();
    const grid=productGrid.hidden;
    productGrid.hidden=!grid;
    showcase.hidden=overview.hidden=grid;
    section.classList.toggle("catalogue",grid);
    if(grid) section.scrollIntoView({behavior:"instant"});
    else {
      measureFlight();
      window.scrollBy({top:section.getBoundingClientRect().top-header.offsetHeight+section.offsetHeight-scene.offsetHeight,behavior:"instant"});
      syncScene();
    }
    toggle.setAttribute("aria-expanded",String(grid));
    toggle.querySelectorAll(".btn__label").forEach(label=>{
      label.textContent=grid?"Slideshow":"View all";
    });
  };
  preference.addEventListener("change",pause);
  document.addEventListener("visibilitychange",schedule);
  show(0);
  new IntersectionObserver(entries=>{
    const entry=entries[entries.length-1];
    // A direct #products load can cross several thresholds before first paint.
    visible=entry.isIntersecting && entry.intersectionRatio>=.3;
    schedule();
  },{threshold:[0,.3,.6,.9]}).observe(showcase);
})();
