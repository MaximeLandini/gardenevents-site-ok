
// Mobile menu
const burger = document.querySelector(".burger");
const mobile = document.querySelector(".mobile");
if (burger && mobile) {
  burger.addEventListener("click", () => {
    const open = mobile.style.display === "block";
    mobile.style.display = open ? "none" : "block";
  });
  mobile.querySelectorAll("a").forEach(a=>{
    a.addEventListener("click", ()=> mobile.style.display="none");
  });
}

// Shared year
document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

// Projects dataset (edit via CMS later)
const PROJECTS = [
  {
    "title": "Façade végétalisée — Onepoint",
    "place": "France",
    "tags": [
      "Naturel",
      "Extérieur"
    ],
    "img": "images/ONEPOINT.jpg"
  },
  {
    "title": "Cour intérieure — Paris 15e",
    "place": "Paris",
    "tags": [
      "Naturel",
      "Extérieur"
    ],
    "img": "images/Paris 15eme.jpg"
  },
  {
    "title": "Mur double hauteur — Village Olympique",
    "place": "93 — Seine-Saint-Denis",
    "tags": [
      "Naturel"
    ],
    "img": "images/Village Olympiaque 93.jpg"
  },
  {
    "title": "Mur d’accueil — Outscale",
    "place": "92 — Hauts-de-Seine",
    "tags": [
      "Naturel"
    ],
    "img": "images/Outscale 92.jpg"
  },
  {
    "title": "Mur végétal — ESCP",
    "place": "Paris",
    "tags": [
      "Naturel"
    ],
    "img": "images/ESCP.jpg"
  },
  {
    "title": "Mur végétal — ESCP (détail)",
    "place": "Paris",
    "tags": [
      "Naturel"
    ],
    "img": "images/ESCP - PARIS.jpg"
  },
  {
    "title": "Mur végétal — ESCP (vue)",
    "place": "Paris",
    "tags": [
      "Naturel"
    ],
    "img": "images/ESCP - PARIS .jpg"
  },
  {
    "title": "Façade — Leclerc",
    "place": "Yvetot",
    "tags": [
      "Naturel",
      "Extérieur"
    ],
    "img": "images/LECLERC DE YVETOT.jpg"
  },
  {
    "title": "Site industriel — Hutchinson",
    "place": "Château-Gontier",
    "tags": [
      "Naturel",
      "Extérieur"
    ],
    "img": "images/Hutchinson I Chateau Gontier sur Mayenne.jpg"
  },
  {
    "title": "Bureaux — Citi",
    "place": "France",
    "tags": [
      "Naturel"
    ],
    "img": "images/Citi.jpg"
  },
  {
    "title": "Mur végétal — Hôpital Cité des Fleurs",
    "place": "Paris",
    "tags": [
      "Naturel"
    ],
    "img": "images/HOPITAL CITE DES FLEURS.JPG"
  },
  {
    "title": "Espace public — Joséphine Baker",
    "place": "Paris",
    "tags": [
      "Naturel",
      "Extérieur"
    ],
    "img": "images/ETS JOSEPHINE BEKER .JPG"
  },
  {
    "title": "Projet — Salomon",
    "place": "Annecy",
    "tags": [
      "Naturel"
    ],
    "img": "images/Salomon - Annecy .JPG"
  },
  {
    "title": "Projet — MB Pack",
    "place": "53 — Mayenne",
    "tags": [
      "Naturel"
    ],
    "img": "images/MB PACK (53).jpg"
  },
  {
    "title": "Projet — Les Sables d’Olonne",
    "place": "85 — Vendée",
    "tags": [
      "Naturel",
      "Extérieur"
    ],
    "img": "images/LES SABLES D OLLONES.jpeg"
  },
  {
    "title": "Projet — Les Sables d’Olonne (vue)",
    "place": "85 — Vendée",
    "tags": [
      "Naturel",
      "Extérieur"
    ],
    "img": "images/LES SABLES D OLLONES .jpeg"
  },
  {
    "title": "Projet — Joséphine Baker (2)",
    "place": "Paris",
    "tags": [
      "Naturel",
      "Extérieur"
    ],
    "img": "images/Josephine Beker.jpeg"
  },
  {
    "title": "Projet — MR Lucas",
    "place": "France",
    "tags": [
      "Naturel"
    ],
    "img": "images/MR Lucas 2025.jpeg"
  },
  {
    "title": "Terrasse & bacs — Paris",
    "place": "Paris",
    "tags": [
      "Pots",
      "Extérieur"
    ],
    "img": "images/IMG_1022.JPG"
  },
  {
    "title": "Mur végétal — intérieur",
    "place": "France",
    "tags": [
      "Naturel"
    ],
    "img": "images/IMG_6551.jpg"
  },
  {
    "title": "Projet — intérieur",
    "place": "France",
    "tags": [
      "Naturel"
    ],
    "img": "images/1717423961863.jpeg"
  },
  {
    "title": "Mousse de forêt stabilisée",
    "place": "Intérieur",
    "tags": [
      "Stabilisé"
    ],
    "img": "images/mousse-de-foret-stabilisee.jpg"
  },
  {
    "title": "Mur stabilisé — feuillages",
    "place": "Intérieur",
    "tags": [
      "Stabilisé"
    ],
    "img": "images/mur-vegetal-stabilise-feuillages.jpg"
  },
  {
    "title": "Réalisation — mur végétal",
    "place": "France",
    "tags": [
      "Naturel"
    ],
    "img": "images/img_4034.jpg"
  },
  {
    "title": "Réalisation — mur végétal",
    "place": "France",
    "tags": [
      "Naturel"
    ],
    "img": "images/img_3993.jpg"
  },
  {
    "title": "Réalisation — mur végétal",
    "place": "France",
    "tags": [
      "Naturel"
    ],
    "img": "images/img_3985.jpg"
  },
  {
    "title": "Réalisation — mur végétal",
    "place": "France",
    "tags": [
      "Naturel"
    ],
    "img": "images/img_3983.jpg"
  },
  {
    "title": "Réalisation — mur végétal",
    "place": "France",
    "tags": [
      "Naturel"
    ],
    "img": "images/img_0703.jpg"
  },
  {
    "title": "Réalisation — mur végétal",
    "place": "France",
    "tags": [
      "Naturel"
    ],
    "img": "images/img_6987.jpg"
  },
  {
    "title": "Projet — BMTP",
    "place": "Laval",
    "tags": [
      "Naturel",
      "Extérieur"
    ],
    "img": "images/BMTP.jpeg"
  }
];

// Render gallery (only if gallery exists)
const gallery = document.getElementById("gallery");
const filters = document.querySelectorAll(".f");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");

function render(filter="Tous"){
  if(!gallery) return;
  const items = filter==="Tous" ? PROJECTS : PROJECTS.filter(p=>p.tags.includes(filter));
  gallery.innerHTML = items.map((p, idx)=>`
    <article class="g" data-idx="${idx}" data-filter="${filter}">
      <img src="${p.img}" alt="${p.title}" loading="lazy">
      <div class="cap">
        <div class="badges">${p.tags.map(t=>`<span class="badge">${t}</span>`).join("")}</div>
        <b>${p.title}</b>
        <span>${p.place}</span>
      </div>
    </article>
  `).join("");
}

function openModal(project){
  if(!modal) return;
  modal.classList.add("is-open");
  modalImg.src = project.img;
  modalTitle.textContent = project.title;
  modalMeta.textContent = `${project.place} • ${project.tags.join(" / ")}`;
}
function closeModal(){
  if(!modal) return;
  modal.classList.remove("is-open");
  modalImg.src = "";
}

if(filters.length){
  filters.forEach(btn=>{
    btn.addEventListener("click", ()=>{
      filters.forEach(b=>b.classList.remove("is-active"));
      btn.classList.add("is-active");
      render(btn.dataset.filter);
    });
  });
}

if(gallery){
  render("Tous");
  gallery.addEventListener("click", (e)=>{
    const card = e.target.closest(".g");
    if(!card) return;
    const filter = card.getAttribute("data-filter");
    const idx = Number(card.getAttribute("data-idx"));
    const items = filter==="Tous" ? PROJECTS : PROJECTS.filter(p=>p.tags.includes(filter));
    openModal(items[idx]);
  });
}

if(modal){
  modal.addEventListener("click", (e)=>{
    if(e.target.id==="modal" || e.target.classList.contains("close")) closeModal();
  });
  document.addEventListener("keydown", (e)=>{ if(e.key==="Escape") closeModal(); });
}

// Mailto form (contact/devis pages)
document.querySelectorAll("form[data-mailto]").forEach(form=>{
  form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const data = new FormData(form);

    const name = data.get("name")||"";
    const email = data.get("email")||"";
    const phone = data.get("phone")||"";
    const city = data.get("city")||"";
    const type = data.get("type")||"";
    const msg = data.get("message")||"";

    const subject = encodeURIComponent(`[Garden Events] ${type ? type+" — " : ""}${city ? city+" — " : ""}${name}`);
    const body = encodeURIComponent(
`Nom / Société : ${name}
Email : ${email}
Téléphone : ${phone}
Ville : ${city}
Type : ${type}

Message :
${msg}

Photos : ajoute-les en réponse à cet email (ou lien Drive/WeTransfer).`
    );
    window.location.href = `mailto:atelier@gardenevents.fr?subject=${subject}&body=${body}`;
  });
});
