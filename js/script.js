const $ = (selector) => document.querySelector(selector);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = !calm && window.Motion;

const entryway = $("#entryway");
const entrywayFallback = setTimeout(() => entryway?.classList.add("is-dismissed"), 4000);
function dismissEntryway() {
  clearTimeout(entrywayFallback);
  entryway?.classList.add("is-dismissed");
}
$("#entryway-skip")?.addEventListener("click", dismissEntryway);
if (calm) dismissEntryway();

const services = {
  Residential: ["Rooftop solar to reduce your home electricity bill.", ["Monthly bill (₹)", "Roof area (sq. ft.)", "Location"]],
  Commercial: ["Solar for shops, offices, hotels and institutions.", ["Monthly bill (₹)", "Roof area (sq. ft.)", "Location"]],
  Industrial: ["Larger solar systems for factories and plants.", ["Monthly bill (₹)", "Roof area (sq. ft.)", "Location"]],
  EPC: ["Engineering, procurement and construction of solar projects.", ["Project location", "Capacity needed", "Project stage"]],
  Consultancy: ["Feasibility and technical advice before you invest.", ["Location", "Requirement"]],
  "Solar products": ["", ["Product needed", "Quantity", "Location"]]
};

const galleryImages = [
  "Aakash Rooftop Geotagged photo.jpeg",
  "Geo Tagged Photo Karam Chand.jpeg",
  "Geo tagged Roof Kashmir Singh Thakur.jpeg",
  "Neelam Suroch geotagged.jpeg",
  "Rajat Geotagged Roof.jpeg",
  "geotAGGED MEERA PANTA.jpeg",
  "geotagged ashok kumar.jpeg",
  "geotagged jaipal.jpeg",
  "geotagged js thakur.jpeg",
  "geotagged karam chand.jpeg",
  "geotagged kartar chand.jpeg",
  "geotagged kn sharma.jpeg",
  "geotagged millie gupta.jpeg",
  "geotagged neena sharma.jpeg",
  "geotagged raj kumar chopra.jpeg",
  "geotagged roof arvind kaushish.jpeg",
  "geotagged satish kumar.jpeg",
  "geotagged seema bansal.jpeg",
  "geotagged sewa dass.jpeg",
  "geotagged subhash dharupta.jpeg",
  "geotagged sushil kumar.jpeg",
  "geotagged usha kumari.jpeg",
  "geotagged vishal thakur.jpeg",
  "geotaggedphoto ram Chand.jpeg",
  "jaswant singh geotagged.jpeg",
  "kanish gangta geotagged.jpeg",
  "karam chand narender geotagged.jpeg",
  "om prakash geotagged.jpeg",
  "roof geotagged seema kumari.jpeg",
  "surinder kumar geotagged.jpeg"
];

const featuredBrands = [
  ["Adani Solar", "https://www.adanisolar.com/", "adani-solar.png"],
  ["Amara Raja", "https://www.amararaja.com/", "amara-raja.png"],
  ["Citizen Solar", "https://www.citizensolar.com/", "citizen-solar.png"],
  ["Emmvee", "https://www.emmvee.com/", "emmvee.png"],
  ["Exide", "https://www.exideindustries.com/", "exide.jpg"],
  ["Goldi Solar", "https://www.goldisolar.com/", "goldi-solar.png"],
  ["Havells", "https://havells.com/", "havells.svg"],
  ["Insolation Energy", "https://insolationenergy.in/", "insolation-energy.png"],
  ["Jakson", "https://www.jakson.com/", "jakson.png"],
  ["Loom Solar", "https://www.loomsolar.com/", "loom-solar.png"],
  ["Luminous", "https://www.luminousindia.com/solar-solutions", "luminous.png"],
  ["Microtek", "https://www.microtekdirect.com/", "microtek.png"],
  ["Navitas Solar", "https://www.navitassolar.com/", "navitas-solar.png"],
  ["Pahal Solar", "https://pahalsolar.com/", "pahal-solar.jpg"],
  ["Polycab", "https://polycab.com/", "polycab.png"],
  ["Premier Energies", "https://www.premierenergies.com/", "premier-energies.png"],
  ["Rayzon Solar", "https://rayzonsolar.com/", "rayzon-solar.png"],
  ["RenewSys", "https://www.renewsysworld.com/", "renewsys.png"],
  ["Saatvik", "https://www.saatvikgroup.com/", "saatvik.png"],
  ["Servotech", "https://www.servotech.in/", "servotech.png"],
  ["SWELECT", "https://www.swelectes.com/", "swelect.svg"],
  ["Tata Power Solar", "https://www.tatapowersolar.com/", "tata-power-solar.png"],
  ["UTL Solar", "https://www.utlsolar.com/", "utl-solar.png"],
  ["Vikram Solar", "https://www.vikramsolar.com/", "vikram-solar.png"],
  ["Waaree", "https://www.waaree.com/", "waaree.png"]
];

const productPhotos = {
  panel: "solar-panel-closeup.webp",
  structure: "solar-array-india.webp",
  inverter: "solar-inverter-photo.webp",
  battery: "solar-storage-photo.webp",
  cable: "solar-installation-detail.webp",
  electrical: "solar-installation-detail.webp",
  monitoring: "solar-inverter-photo.webp",
  accessory: "solar-installation-detail.webp"
};
const productPhotoAlt = {
  panel: "Photograph of photovoltaic solar cells",
  structure: "Photograph of a solar panel support structure",
  inverter: "Photograph of a solar inverter monitoring display",
  battery: "Photograph of a portable solar storage power station",
  cable: "Photograph of solar installation wiring and connectors",
  electrical: "Photograph of solar installation wiring and connectors",
  monitoring: "Photograph of a solar inverter monitoring display",
  accessory: "Photograph of solar installation wiring and connectors"
};

const products = {
  Panels: [
      { name: "N-type TOPCon bifacial module", brand: "Citizen Solar · Enlight", spec: "580–600 Wp · 144 half-cut cells · bifacial glass-to-glass", kind: "panel", image: "citizen-topcon.jpg", imageAlt: "Citizen Solar N-type TOPCon bifacial solar module", datasheet: "https://www.citizensolar.com/wp-content/uploads/2025/10/TOPCON_DATASHEET.pdf" },
      { name: "N-type TOPCon bifacial module", brand: "Waaree · Elite series", spec: "625 Wp · M10 · bifacial glass-to-glass module", kind: "panel", image: "waaree-elite-625.jpg", imageAlt: "Waaree Elite N-type TOPCon bifacial solar module", datasheet: "https://shop.waaree.com/waaree-625w-n-type-topcon-bifacial-glass-to-glass-solar-panel-m10-156-half-cells/", documentLabel: "View product" },
      { name: "N-type TOPCon module", brand: "Goldi Solar · Heloc", spec: "690–715 Wp · 132 TOPCon cells · dual-glass", kind: "panel", image: "goldi-heloc.webp", imageAlt: "Goldi Solar Heloc solar module", datasheet: "https://goldisolar.com/wp-content/uploads/2026/03/GOLDI_Datasheet_GS12-T132-GF-690-Wp-715-Wp_V1.0.pdf" },
      { name: "Mono PERC M10 module", brand: "Vikram Solar · M10 series", spec: "Up to 610 Wp · up to 22.01% efficiency · monofacial options", kind: "panel", image: "vikram-mono-perc-m10.jpg", imageAlt: "Vikram Solar Hypersol M10 144-cell solar module", datasheet: "https://www.vikramsolar.us/wp-content/uploads/2024/05/Vikram-Solar-mono-Perc-m10_may.pdf" },
      { name: "N-type TOPCon bifacial", brand: "Adani Solar · G12R series", spec: "590–620 Wp · 132 half-cut cells · bifacial dual-glass", kind: "panel", image: "adani-topcon.webp", imageAlt: "Adani Solar TOPCon M10 photovoltaic module", datasheet: "https://www.adanisolar.com/-/media/Project/AdaniSolar/Downloads/Certificates-2024/TOPConG2GmodulesRec-Module16042025.pdf" },
      { name: "Multicrystalline module", brand: "RenewSys · DESERV 3M6/3M6H", spec: "270–345 Wp · 60/72 cells · legacy model series", kind: "panel", image: "renewsys-deserv.webp", imageAlt: "RenewSys DESERV solar module", datasheet: "https://uslpv.com/wp-content/uploads/2023/10/RenewSys-DESERV-Multi-Crystalline-TDS-3M6-3M6H-Series-G1-1.pdf" }
  ],
  Structures: [
      { name: "Rooftop mounting structure", brand: "Tata Steel Colors · ILIOS", spec: "Roof-profile-specific clips and rails · final design depends on roof and wind loads", kind: "structure", image: "tata-ilios-structure.jpg", imageAlt: "Tata Steel Colors ILIOS solar mounting section", imageFit: "cover", imagePosition: "left", datasheet: "https://www.tatasteelcolors.com/wp-content/uploads/2026/07/TSC-ILIOS-BROCHURE-VR5-Proofchecked-1.pdf", documentLabel: "View brochure" },
      { name: "Ground-mount structure", brand: "Tata Steel Colors · ILIOS", spec: "C and hat-section options · coating and dimensions selected for the project", kind: "structure", image: "tata-ilios-structure.jpg", imageAlt: "Tata Steel Colors ILIOS solar mounting section", imageFit: "cover", imagePosition: "left", datasheet: "https://www.tatasteelcolors.com/wp-content/uploads/2026/07/TSC-ILIOS-BROCHURE-VR5-Proofchecked-1.pdf", documentLabel: "View brochure" }
  ],
  "Inverters and batteries": [
      { name: "Three-phase hybrid inverter", brand: "Polycab Solar · LV hybrid", spec: "10 kW · 3 MPPT · backup switching and smart-load control", kind: "inverter", image: "polycab-hybrid-10kw.webp", imageAlt: "Polycab three-phase 10 kW hybrid solar inverter", datasheet: "https://polycab.com/polycab-solar-hybrid-lv-inverter-3ph-3-mppt-10000-watt-with-rms/c-71667/p-71682", documentLabel: "View product" },
      { name: "Residential grid-tie inverter", brand: "Havells · Enviro GTi1100 NG", spec: "1.1 kW · single phase · single MPPT · up to 97.5% efficiency", kind: "inverter", image: "havells-enviro-gti1100.jpg", imageAlt: "Havells Enviro GTi1100 solar grid-tie inverter", datasheet: "https://havells.com/media/wysiwyg/solar/ENVIRO-GTI-1-1KW-4KW-SINGLE-PHASE.pdf" },
      { name: "Residential on-grid inverter", brand: "Saatvik · Uday series", spec: "1.1–6 kW · single phase · over 98.7% peak efficiency", kind: "inverter", image: "saatvik-uday.jpg", imageAlt: "Saatvik Uday series solar inverters", imageFit: "cover", datasheet: "https://www.saatvikgroup.com/inverters", documentLabel: "View product" },
      { name: "Residential on-grid inverter", brand: "Sungrow · SG5.0/6.0RS", spec: "5–6 kW class · single phase · datasheet lists PV input and grid parameters", kind: "inverter", image: "sungrow-sg5-rs.webp", imageAlt: "Sungrow SG5.0/6.0RS string inverter", datasheet: "https://info-support.sungrowpower.com/application/pdf/2023/07/22/DS_20220714_SG5.0_6.0RS_Datasheet_V12_EN(GL).pdf" },
      { name: "Hybrid inverter", brand: "GoodWe · ES G2 series", spec: "3–6 kW class · single phase · low-voltage battery compatible", kind: "inverter", image: "goodwe-es-g2.webp", imageAlt: "GoodWe ES G2 hybrid inverter", datasheet: "https://en.goodwe.com/Ftp/Datasheet/Residential/GW_ES%20G2_Datasheet-EN.pdf" },
      { name: "Solar tubular battery", brand: "Exide · SolarNXT series", spec: "12 V models · 26–200 Ah range in the brochure · select capacity per design", kind: "battery", image: "exide-solarnxt.jpg", imageAlt: "Exide tubular solar battery", imageFit: "cover", datasheet: "https://stage.exideindustries.com/static-files/pdf/AGM-Virla-Solar-battery.pdf", documentLabel: "View battery brochure" }
  ],
  Electrical: [
      { name: "Solar PV DC cable", brand: "Polycab · H1Z2Z2-K", spec: "1500 V DC nominal rating · UV/weather-resistant · multiple conductor sizes", kind: "cable", image: "polycab-solar-cable.webp", imageAlt: "Polycab solar photovoltaic cable", datasheet: "https://cms.polycab.com/media/jqvffc3o/polycab_solar-pv-dc-cable_v1.pdf" },
      { name: "AC power cable", brand: "Polycab · LT XLPE cable", spec: "Up to 1.1 kV AC · conductor, core count and armouring options by model", kind: "cable", image: "polycab-solar-cable.webp", imageAlt: "Polycab electrical power cable", datasheet: "https://cms.polycab.com/media/cxibmmjk/final_lt-cable-catalog_v9_ord-10054.pdf", documentLabel: "View cable catalog" },
      { name: "AC distribution box (ACDB)", brand: "Polycab Solar Box", spec: "Single/three-phase options · breaker and AC surge protection by model", kind: "electrical", image: "polycab-solar-acdb.webp", imageAlt: "Polycab AC solar distribution box", datasheet: "https://cms.polycab.com/media/aprgt02u/polycab_acdb-dcdb.pdf" },
      { name: "DC distribution box (DCDB)", brand: "Polycab Solar Box", spec: "Model options include DC isolator/MCB and surge protection · confirm string rating", kind: "electrical", image: "polycab-solar-box.webp", imageAlt: "Polycab solar distribution box", datasheet: "https://cms.polycab.com/media/aprgt02u/polycab_acdb-dcdb.pdf" },
      { name: "PV surge protection device", brand: "DEHN · DEHNguard MP YPV", spec: "Type 2 DC protection · 1170/1500 V models · select rating for array voltage", kind: "electrical", image: "dehn-dehnguard.webp", imageAlt: "DEHNguard surge protection device", datasheet: "https://www.dehn-international.com/sites/default/files/media/files/dehnguard_mp_ypv_ds451_en_0224.pdf" },
      { name: "Solar earthing kit", brand: "JMV LPS · Solar Earthing Kit", spec: "Copper-coated steel rod and earth-enhancement compound · site design required", kind: "electrical", image: "jmv-earthing-rod.webp", imageAlt: "JMV copper-bonded steel earthing rod", datasheet: "https://5.imimg.com/data5/KQ/CQ/MY-2156866/copper-plated-electrode.pdf" }
  ],
  Monitoring: [
      { name: "Inverter data logger", brand: "Sungrow · WiNet-S", spec: "Wi-Fi and Ethernet · IP66 enclosure · monitoring compatibility depends on inverter", kind: "monitoring", image: "sungrow-winet-s.webp", imageAlt: "Sungrow WiNet-S intelligent gateway", datasheet: "https://uk.sungrowpower.com/upload/file/20210519/en%20ds%20winet-s%20datasheet.pdf" },
      { name: "PV connectors", brand: "Stäubli · MC4-Evo 2", spec: "Photovoltaic connector family · IEC/UL 1500 V DC rated variants", kind: "accessory", imagePath: "assets/products/solar-installation-detail.webp", imageAlt: "Solar photovoltaic connectors and wiring on a roof", imageFit: "cover", imageCaption: "Representative installation image", datasheet: "https://www.staubli.com/content/dam/ecs/catalogs-brochures/RE/SOL-MC4-Evo-2-11014101-en.pdf" }
  ]
};

let step = 0;
let pick = "";
let data = {};
let activeImage = 0;
let productCategory = "Panels";
let productCarousel;
let galleryCarousel;
let brandCarousel;
const whatsappNumber = "918091853310";

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);
}

function fillCarouselTrack(track, markup, scroller) {
  track.innerHTML = markup;
  const originals = [...track.children];
  if (!originals.length) return;

  const originalCount = originals.length;
  track.dataset.originalCount = String(originalCount);
  const baseWidth = track.scrollWidth;
  let copies = 1;
  while (track.scrollWidth < baseWidth + scroller.clientWidth && copies < 12) {
    originals.forEach((item) => {
      const copy = item.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      copy.tabIndex = -1;
      copy.addEventListener("mousedown", (event) => event.preventDefault());
      copy.addEventListener("focusin", (event) => event.target.blur());
      copy.querySelectorAll("a, button, input, [tabindex]").forEach((control) => {
        control.tabIndex = -1;
        control.addEventListener("mousedown", (event) => event.preventDefault());
      });
      track.append(copy);
    });
    copies += 1;
  }
}

function setupCarousel({ scroller, track, previous, next, toggle, counter, label, speed }) {
  let paused = calm;
  let pointerOver = false;
  let focused = false;
  let visible = !("IntersectionObserver" in window);
  let dragged = false;
  let dragStart = null;
  let suppressClick = false;
  let manualPauseUntil = 0;
  let lastTime = 0;
  let lastAnnouncedIndex = -1;
  let animationFrame;

  function metrics() {
    const originalCount = Number(track.dataset.originalCount) || 0;
    if (!originalCount) return { count: 0, loopWidth: 0, step: 0 };
    const first = track.children[0];
    const nextCopy = track.children[originalCount];
    const loopWidth = nextCopy ? nextCopy.offsetLeft - first.offsetLeft : 0;
    const step = track.children[1] ? track.children[1].offsetLeft - first.offsetLeft : first.getBoundingClientRect().width;
    return { count: originalCount, loopWidth, step };
  }

  function updateCounter() {
    const { count, loopWidth, step } = metrics();
    if (!count || !step) return;
    const position = loopWidth ? ((scroller.scrollLeft % loopWidth) + loopWidth) % loopWidth : scroller.scrollLeft;
    const index = Math.floor((position + step / 2) / step) % count;
    if (index !== lastAnnouncedIndex) {
      counter.textContent = `${label} ${index + 1} of ${count} · swipe or drag to browse`;
      lastAnnouncedIndex = index;
    }
  }

  function setPaused(value) {
    paused = value;
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.setAttribute("aria-label", `${paused ? "Play" : "Pause"} ${label.toLowerCase()} auto-scroll`);
    toggle.textContent = paused ? "▶" : "Ⅱ";
  }

  function move(direction) {
    const { loopWidth, step } = metrics();
    if (!step) return;
    manualPauseUntil = performance.now() + 1200;
    if (loopWidth && scroller.scrollLeft >= loopWidth) scroller.scrollLeft %= loopWidth;
    if (direction < 0 && scroller.scrollLeft < step / 2 && loopWidth) {
      scroller.scrollLeft = loopWidth;
    }
    scroller.scrollBy({ left: direction * step, behavior: calm ? "auto" : "smooth" });
    updateCounter();
  }

  function animate(time) {
    const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
    lastTime = time;
    const { loopWidth } = metrics();
    if (!paused && !pointerOver && !focused && visible && document.visibilityState === "visible" && !dragStart && time >= manualPauseUntil && loopWidth) {
      scroller.scrollLeft += speed * delta;
      if (scroller.scrollLeft >= loopWidth) scroller.scrollLeft %= loopWidth;
    }
    updateCounter();
    if (!calm) animationFrame = requestAnimationFrame(animate);
  }

  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  toggle.addEventListener("click", () => setPaused(!paused));
  scroller.addEventListener("scroll", updateCounter, { passive: true });
  scroller.addEventListener("pointerenter", () => { pointerOver = true; });
  scroller.addEventListener("pointerleave", () => { pointerOver = false; });
  scroller.addEventListener("focusin", () => { focused = true; });
  scroller.addEventListener("focusout", (event) => {
    focused = scroller.contains(event.relatedTarget);
  });
  scroller.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) {
      manualPauseUntil = performance.now() + 1200;
      return;
    }
    dragStart = { x: event.clientX, scrollLeft: scroller.scrollLeft };
    dragged = false;
  });
  scroller.addEventListener("pointermove", (event) => {
    if (!dragStart) return;
    const distance = event.clientX - dragStart.x;
    if (Math.abs(distance) > 5) dragged = true;
    if (dragged) {
      scroller.classList.add("is-dragging");
      scroller.scrollLeft = dragStart.scrollLeft - distance;
    }
  });
  const finishDrag = () => {
    if (!dragStart) return;
    dragStart = null;
    scroller.classList.remove("is-dragging");
    manualPauseUntil = performance.now() + 1200;
    const { loopWidth } = metrics();
    if (loopWidth && scroller.scrollLeft >= loopWidth) scroller.scrollLeft %= loopWidth;
    if (dragged) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
    }
  };
  scroller.addEventListener("pointerup", finishDrag);
  scroller.addEventListener("pointercancel", finishDrag);
  scroller.addEventListener("click", (event) => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, true);

  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.05 })
    : null;
  observer?.observe(scroller);
  setPaused(calm);
  if (!calm) animationFrame = requestAnimationFrame(animate);

  return {
    refresh(reset = true) {
      if (reset) {
        const sourceItems = [...track.children].slice(0, Number(track.dataset.originalCount) || 0);
        if (!sourceItems.length) return;
        fillCarouselTrack(track, sourceItems.map((item) => item.outerHTML).join(""), scroller);
        scroller.scrollLeft = 0;
      }
      lastAnnouncedIndex = -1;
      updateCounter();
    },
    destroy() {
      cancelAnimationFrame(animationFrame);
      observer?.disconnect();
    }
  };
}

function renderGallery() {
  const track = $("#gallery-track");
  const scroller = $("#gallery-scroll");
  const markup = galleryImages.map((filename, index) => {
    const src = `assets/gallery/${encodeURIComponent(filename).replace(/%2F/gi, "/")}`;
    return `<button class="gallery-slide" type="button" data-image="${index}" aria-label="View project photo ${index + 1} of ${galleryImages.length}">
      <img src="${src}" alt="AVS solar installation photo ${index + 1}" loading="lazy" decoding="async">
    </button>`;
  }).join("");
  fillCarouselTrack(track, markup, scroller);
  $("#gallery-counter").textContent = `${galleryImages.length} project photos · swipe or drag to browse`;
}

function openGalleryImage(index) {
  activeImage = (index + galleryImages.length) % galleryImages.length;
  const filename = galleryImages[activeImage];
  $("#lightbox-image").src = `assets/gallery/${encodeURIComponent(filename).replace(/%2F/gi, "/")}`;
  $("#lightbox-image").alt = `AVS solar installation photo ${activeImage + 1}`;
  $("#lightbox-count").textContent = `${activeImage + 1} / ${galleryImages.length}`;
  const dialog = $("#lightbox");
  if (!dialog.open) dialog.showModal();
}

renderGallery();
galleryCarousel = setupCarousel({
  scroller: $("#gallery-scroll"),
  track: $("#gallery-track"),
  previous: $("#gallery-prev"),
  next: $("#gallery-next"),
  toggle: $("#gallery-pause"),
  counter: $("#gallery-counter"),
  label: "Photo",
  speed: 28
});
$("#gallery-track").addEventListener("click", (event) => {
  const image = event.target.closest("[data-image]");
  if (image) openGalleryImage(Number(image.dataset.image));
});

const brandMarkup = featuredBrands.map(([name, url, logo]) => `
  <a class="brand-tile" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(name)} website">
    <img class="brand-logo" src="assets/brand/manufacturers/${encodeURIComponent(logo)}" alt="${escapeHtml(name)} logo" loading="lazy">
    <span class="brand-wordmark">${escapeHtml(name)}</span>
  </a>`).join("");
fillCarouselTrack($("#brand-track"), brandMarkup, $("#brand-scroll"));
brandCarousel = setupCarousel({
  scroller: $("#brand-scroll"),
  track: $("#brand-track"),
  previous: $("#brand-prev"),
  next: $("#brand-next"),
  toggle: $("#brand-pause"),
  counter: $("#brand-counter"),
  label: "Brand",
  speed: 18
});
addEventListener("resize", () => {
  productCarousel?.refresh();
  galleryCarousel?.refresh();
  brandCarousel?.refresh();
}, { passive: true });
$("#lightbox").addEventListener("click", (event) => {
  if (event.target === $("#lightbox")) $("#lightbox").close();
});
$(".lightbox-close").addEventListener("click", () => $("#lightbox").close());
$(".lightbox-prev").addEventListener("click", () => openGalleryImage(activeImage - 1));
$(".lightbox-next").addEventListener("click", () => openGalleryImage(activeImage + 1));
$("#lightbox").addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") openGalleryImage(activeImage - 1);
  if (event.key === "ArrowRight") openGalleryImage(activeImage + 1);
});

Object.entries(services).filter(([name]) => name !== "Solar products").forEach(([name, details]) => {
  const item = document.createElement("div");
  item.className = "sol";
  item.innerHTML = `<button type="button" aria-expanded="false">${name}<span aria-hidden="true">+</span></button>
    <div class="panel"><p>${details[0]}</p><p><a class="btn" href="#finder">Discuss my ${name.toLowerCase()} need <span aria-hidden="true">→</span></a></p></div>`;
  const button = item.querySelector("button");
  const panel = item.querySelector(".panel");
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", expanded);
    button.lastElementChild.textContent = expanded ? "−" : "+";
    panel.style.visibility = "visible";
    const finish = () => {
      panel.style.height = expanded ? "auto" : "0";
      panel.style.visibility = expanded ? "visible" : "hidden";
    };
    if (M) M.animate(panel, { height: [panel.offsetHeight + "px", expanded ? panel.scrollHeight + "px" : "0px"] }, { duration: 0.4 }).then(finish);
    else finish();
  });
  item.querySelector("a").addEventListener("click", () => {
    pick = name;
    step = 1;
    drawForm();
  });
  $("#sols").append(item);
});

function drawForm(error = "") {
  const form = $("#wiz");
  $("#prog").style.width = `${Math.min(step + 1, 3) * 33.34}%`;
  $("#step-label").textContent = `STEP ${Math.min(step + 1, 3)} OF 3`;
  const field = (name) => `<label>${escapeHtml(name)}<input name="${escapeHtml(name)}" value="${escapeHtml(data[name])}"></label>`;
  if (step === 0) {
    form.innerHTML = `<p>Choose a service to begin.</p><div class="chips">${Object.keys(services).filter((name) => name !== "Solar products").map((name) => `<button type="button" class="btn alt" data-service="${escapeHtml(name)}">${escapeHtml(name)}</button>`).join("")}</div>`;
  } else if (step === 1) {
    form.innerHTML = `<h3>${escapeHtml(pick)}</h3>${services[pick][1].map(field).join("")}<button type="button" class="btn alt" data-back>Back</button> <button class="btn">Continue</button>`;
  } else if (step === 2) {
    form.innerHTML = `${["Name", "Mobile number", "Email"].map(field).join("")}<label><input type="checkbox" name="ok"> I agree that AVS may contact me about this enquiry.</label><p class="err" role="alert">${escapeHtml(error)}</p><button type="button" class="btn alt" data-back>Back</button> <button class="btn">Prepare enquiry</button>`;
  } else {
    const text = `AVS enquiry: ${pick}\n${Object.entries(data).filter(([key, value]) => value && key !== "ok").map(([key, value]) => `${key}: ${value}`).join("\n")}`;
    form.innerHTML = `<h3>Your enquiry is ready</h3><p>It has not been sent yet. You can send it to AVS on WhatsApp.</p><p class="enquiry-summary">${escapeHtml(text)}</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}">Open WhatsApp to AVS</a> <button type="button" class="btn alt" data-reset>Start again</button>`;
  }
  if (M) M.animate(form, { opacity: [0, 1], x: [30, 0] }, { duration: 0.35 });
}

function saveForm() {
  new FormData($("#wiz")).forEach((value, key) => { data[key] = value; });
}

$("#wiz").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.service) {
    pick = button.dataset.service;
    step = 1;
    drawForm();
  } else if (button.hasAttribute("data-back")) {
    saveForm();
    step -= 1;
    drawForm();
  } else if (button.hasAttribute("data-reset")) {
    step = 0;
    data = {};
    drawForm();
  }
});

$("#wiz").addEventListener("submit", (event) => {
  event.preventDefault();
  if (step === 2) delete data.ok;
  saveForm();
  if (step === 2) {
    if (!data.Name?.trim()) return drawForm("Enter your name.");
    if (!/^[6-9]\d{9}$/.test(data["Mobile number"] || "")) return drawForm("Enter a 10-digit mobile number.");
    if (!data.ok) return drawForm("Tick the box so AVS can contact you.");
  }
  step += 1;
  drawForm();
});
drawForm();

function productPhoto(product) {
  if (product.imagePath) return product.imagePath;
  const image = product.image
    ? `manufacturer/${encodeURIComponent(product.image)}`
    : encodeURIComponent(productPhotos[product.kind] || productPhotos.accessory);
  return `assets/products/${image}`;
}

function renderProducts(category) {
  productCategory = category;
  const items = products[category];
  $("#tabs").innerHTML = Object.keys(products).map((name) => `<button type="button" class="btn ${name === category ? "" : "alt"}" aria-pressed="${name === category}">${escapeHtml(name)}</button>`).join("");
  const markup = items.map((product, index) => {
    return `<article class="product-page">
      <button class="product-visual" type="button" data-product="${index}" aria-label="Enquire about ${escapeHtml(product.name)}">
        <img src="${productPhoto(product)}" alt="${escapeHtml(product.imageAlt || productPhotoAlt[product.kind] || productPhotoAlt.accessory)}" data-fit="${product.imageFit || "contain"}" data-position="${product.imagePosition || "center"}" loading="lazy">
        <span class="photo-caption">${escapeHtml(product.imageCaption || "Manufacturer image")}</span>
      </button>
      <h3>${escapeHtml(product.name)}</h3>
      <p class="product-brand">${escapeHtml(product.brand)}</p>
      <p class="product-spec">${escapeHtml(product.spec)}</p>
      <div class="product-actions">
        <button class="btn alt product-enquire" type="button" data-product="${index}">Enquire <span aria-hidden="true">→</span></button>
        <a class="product-datasheet" href="${product.datasheet}" target="_blank" rel="noopener noreferrer">${escapeHtml(product.documentLabel || "View datasheet")} ↗</a>
      </div>
    </article>`;
  }).join("");
  fillCarouselTrack($("#product-track"), markup, $("#product-book"));
  $("#product-book").scrollLeft = 0;
  productCarousel?.refresh(false);
}

function selectProduct(index) {
  const product = products[productCategory][index];
  if (!product) return;
  pick = "Solar products";
  data = { "Product needed": product.name, Brand: product.brand, "Typical specification": product.spec };
  step = 1;
  drawForm();
}

$("#tabs").addEventListener("click", (event) => {
  if (event.target.matches("button")) {
    renderProducts(event.target.textContent);
  }
});
$("#product-track").addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (button) selectProduct(Number(button.dataset.product));
});
productCarousel = setupCarousel({
  scroller: $("#product-book"),
  track: $("#product-track"),
  previous: $("#product-prev"),
  next: $("#product-next"),
  toggle: $("#product-pause"),
  counter: $("#product-counter"),
  label: "Product",
  speed: 22
});
renderProducts("Panels");

function addGuideMessage(message, sender) {
  const bubble = document.createElement("p");
  bubble.className = `assistant-bubble ${sender}`;
  bubble.textContent = message;
  $("#assistant-messages").append(bubble);
  $("#assistant-messages").scrollTop = $("#assistant-messages").scrollHeight;
}

function guideResponse(question) {
  const text = question.toLowerCase();
  if (/save|bill|cost|price|estimate|calculator/.test(text)) {
    return "The rooftop calculator gives a rough first estimate from your bill, roof area and tariff. Actual system size, costs and savings need a site assessment. Try the calculator section for an indicative estimate.";
  }
  if (/panel|product|brand|battery|inverter|datasheet/.test(text)) {
    return "The product section has solar panels, structures, inverters, batteries, electrical equipment and monitoring options, with linked product documents. Ask AVS to confirm the exact current model and specification.";
  }
  if (/install|process|survey|after|enquir|start|next step/.test(text)) {
    return "The usual next steps are a consultation, site survey, system design and proposal, then procurement, installation and commissioning. Use the enquiry form and the AVS team can review your location and requirements.";
  }
  if (/subsid|government|scheme/.test(text)) {
    return "Subsidy eligibility and amounts depend on the current scheme and your installation. Please confirm the latest rules directly with AVS before making a decision.";
  }
  if (/address|office|location|visit|contact|phone|whatsapp/.test(text)) {
    return "AVS has offices in Mehsana, Himachal Pradesh and Mohali. The contact section lists the full addresses, the brochure and phone/email details.";
  }
  if (/how does|work|rooftop|solar/.test(text)) {
    return "Rooftop panels convert sunlight into electricity. An inverter makes that electricity usable in your building, and the final design depends on your roof, usage and local connection requirements.";
  }
  return "I’m the on-page solar guide, not a live AI service. I can help with products, the enquiry process, the calculator and contact details. For a tailored answer, message the AVS team on WhatsApp.";
}

function askGuide(question) {
  const prompt = question.trim();
  if (!prompt) return;
  addGuideMessage(prompt, "user");
  const reply = document.createElement("p");
  reply.className = "assistant-bubble";
  reply.textContent = guideResponse(prompt);
  const link = document.createElement("a");
  link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello AVS, I have a question: ${prompt}`)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Ask AVS on WhatsApp";
  reply.append(document.createElement("br"), link);
  $("#assistant-messages").append(reply);
  $("#assistant-messages").scrollTop = $("#assistant-messages").scrollHeight;
}

$("#assistant-toggle").addEventListener("click", () => {
  const panel = $("#assistant-panel");
  panel.hidden = !panel.hidden;
  $("#assistant-toggle").setAttribute("aria-expanded", String(!panel.hidden));
  if (!panel.hidden) {
    if (!$("#assistant-messages").children.length) addGuideMessage("Hi! I can help you find product information, estimate savings or get in touch with AVS.", "guide");
    $("#assistant-input").focus();
  }
});
$("#assistant-close").addEventListener("click", () => {
  $("#assistant-panel").hidden = true;
  $("#assistant-toggle").setAttribute("aria-expanded", "false");
  $("#assistant-toggle").focus();
});
$("#assistant-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#assistant-input");
  askGuide(input.value);
  input.value = "";
  input.focus();
});
$("#assistant-prompts").addEventListener("click", (event) => {
  const prompt = event.target.closest("button");
  if (prompt) askGuide(prompt.textContent);
});

addEventListener("scroll", () => {
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  $("#top").style.transform = `scaleX(${maxScroll > 0 ? scrollY / maxScroll : 0})`;
}, { passive: true });

if (!calm) {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;
      card.style.transform = `perspective(700px) rotateY(${x / 35}deg) rotateX(${-y / 35}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

const calculator = {
  performanceRatio: 0.78,
  annualTariffIncrease: 0.05,
  costPerKw: { low: 45000, high: 65000 },
  locations: { Shimla: 4.3, Solan: 4.6, Mandi: 4.5, Kangra: 4.7, Other: 4.5 }
};
function calculateSavings() {
  const unitsInput = $("#units");
  const tariffInput = $("#tar");
  const monthlyUsage = unitsInput.valueAsNumber;
  const tariff = tariffInput.valueAsNumber;
  const location = $("#location").value;
  const result = $("#res");
  if (![monthlyUsage, tariff].every(Number.isFinite) || !unitsInput.validity.valid || !tariffInput.validity.valid) {
    result.textContent = "Enter valid monthly units and an energy charge within the limits shown on the form.";
    return;
  }
  const sunHours = calculator.locations[location] ?? calculator.locations.Other;
  const annualUsage = monthlyUsage * 12;
  const systemSize = monthlyUsage / (sunHours * 30 * calculator.performanceRatio);
  const generation = systemSize * sunHours * 365 * calculator.performanceRatio;
  const offsetUnits = Math.min(generation, annualUsage);
  const firstYearSavings = offsetUnits * tariff;
  const costLow = systemSize * calculator.costPerKw.low;
  const costHigh = systemSize * calculator.costPerKw.high;
  const annualIncrease = 1 + calculator.annualTariffIncrease;
  const paybackYears = (cost) => Math.log1p(cost * calculator.annualTariffIncrease / firstYearSavings) / Math.log(annualIncrease);
  const paybackLow = paybackYears(costLow);
  const paybackHigh = paybackYears(costHigh);
  const projectedSavings = (years) => firstYearSavings * (annualIncrease ** years - 1) / calculator.annualTariffIncrease;
  const tenYearSavings = projectedSavings(10);
  const billOffset = annualUsage ? offsetUnits / annualUsage * 100 : 0;
  const number = (value) => Math.round(value).toLocaleString("en-IN");
  result.innerHTML = `<span>Estimated system size</span><b>${systemSize.toFixed(1)} kW</b>
    <span>Annual generation</span><b>${number(generation)} units</b>
    <span>Estimated first-year bill offset</span><b>₹${number(firstYearSavings)} (${Math.round(billOffset)}%)</b>
    <span>Indicative system cost</span><b>₹${number(costLow)}–₹${number(costHigh)}</b>
    <span>Payback with 5% annual tariff increases</span><b>${paybackLow.toFixed(1)}–${paybackHigh.toFixed(1)} years</b>
    <p>Usage-based estimate for ${number(monthlyUsage)} units/month at ₹${tariff.toFixed(2)}/unit · ${sunHours.toFixed(1)} equivalent sun-hours/day assumed.</p>
    <p>At a 5% annual tariff increase, estimated cumulative bill offset over 10 years is ₹${number(tenYearSavings)}.</p>
    <a class="btn" href="#finder">Get my solar proposal <span aria-hidden="true">→</span></a>`;
}
$("#cf").addEventListener("input", calculateSavings);
calculateSavings();

if (M) {
  M.animate(".hero-copy > *", { opacity: [0, 1], y: [30, 0] }, { delay: M.stagger(0.12), duration: 0.7 });
  M.inView("h2", (element) => M.animate(element.target || element, { opacity: [0, 1], y: [18, 0] }, { duration: 0.6 }));
}
