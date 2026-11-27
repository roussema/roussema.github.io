'use strict';
/* ══════════════════════════════════════════════════════════
   ROUSSET Maël — Portfolio  |  script.js
   Studio Architectural & Éditorial Minimaliste
   ══════════════════════════════════════════════════════════ */

/* ───────────────────────────────────────────
   1. HORLOGE EN DIRECT & JOUR DE LA SEMAINE (FR)
─────────────────────────────────────────── */
const JOURS_FR = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

const elDay   = document.getElementById('day-display');
const elClock = document.getElementById('clock-display');

function mettreAJourTemps() {
  const maintenant = new Date();

  if (elDay) {
    elDay.textContent = JOURS_FR[maintenant.getDay()];
  }

  if (elClock) {
    const hh = String(maintenant.getHours()).padStart(2, '0');
    const mm = String(maintenant.getMinutes()).padStart(2, '0');
    const ss = String(maintenant.getSeconds()).padStart(2, '0');
    elClock.textContent = `${hh}:${mm}:${ss}`;
  }
}

mettreAJourTemps();
setInterval(mettreAJourTemps, 1000);

/* ───────────────────────────────────────────
   2. COPIE DE L'ADRESSE E-MAIL (HUD BAS GAUCHE)
─────────────────────────────────────────── */
const EMAIL_ADRESSE = 'maelrousset04@gmail.com';
const btnEmail      = document.getElementById('email-btn');
const copiedMsg     = document.getElementById('copied-msg');

function copierTexte(texte) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(texte);
  }
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.value = texte;
    Object.assign(input.style, { position: 'fixed', opacity: '0', pointerEvents: 'none' });
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    resolve();
  });
}

function afficherConfirmationCopie(element) {
  const target = element || copiedMsg;
  if (!target) return;
  target.classList.add('show');
  clearTimeout(target._timer);
  target._timer = setTimeout(() => {
    target.classList.remove('show');
  }, 2200);
}

if (btnEmail) {
  btnEmail.addEventListener('click', () => {
    copierTexte(EMAIL_ADRESSE)
      .then(() => afficherConfirmationCopie(copiedMsg))
      .catch(console.warn);
  });
}

/* ───────────────────────────────────────────
   3. NAVIGATION FLUIDE (SMOOTH SCROLL)
─────────────────────────────────────────── */
const btnAccueil = document.getElementById('btn-accueil');
if (btnAccueil) {
  btnAccueil.addEventListener('click', (e) => {
    e.preventDefault();
    fermerToutesModales(true);
    fermerDetailProjet();
    fermerLightbox();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const btnAbout = document.querySelector('.hud-tr');
if (btnAbout) {
  btnAbout.addEventListener('click', () => {
    fermerToutesModales(true);
    fermerDetailProjet();
    fermerLightbox();
  });
}

/* ───────────────────────────────────────────
   4. CURSEUR & PRÉVISUALISATION D'IMAGE AU SURVOL DU MENU
─────────────────────────────────────────── */
const previewBox = document.getElementById('cursor-preview');
const previewImg = document.getElementById('cursor-preview-img');

let sourisX = window.innerWidth / 2;
let sourisY = window.innerHeight / 2;
let animX = sourisX;
let animY = sourisY;
let enMouvement = false;

window.addEventListener('mousemove', (e) => {
  sourisX = e.clientX;
  sourisY = e.clientY;
  if (!enMouvement) {
    enMouvement = true;
    animerCurseur();
  }
});

function animerCurseur() {
  // Lissage inertiel (lerp)
  animX += (sourisX - animX) * 0.15;
  animY += (sourisY - animY) * 0.15;

  if (previewBox) {
    previewBox.style.left = `${animX}px`;
    previewBox.style.top  = `${animY}px`;
  }

  if (Math.abs(sourisX - animX) > 0.1 || Math.abs(sourisY - animY) > 0.1) {
    requestAnimationFrame(animerCurseur);
  } else {
    enMouvement = false;
  }
}

document.querySelectorAll('.menu-item[data-preview]').forEach((item) => {
  const src = item.dataset.preview;

  item.addEventListener('mouseenter', () => {
    if (!src || !previewBox || !previewImg) return;

    // Tentative de chargement pour éviter l'icône brisée
    const imgTest = new Image();
    imgTest.src = src;
    imgTest.onload = () => {
      previewImg.src = src;
      previewBox.classList.add('is-visible');
    };
  });

  item.addEventListener('mouseleave', () => {
    if (previewBox) {
      previewBox.classList.remove('is-visible');
    }
  });
});

/* ───────────────────────────────────────────
   5. GESTION DES MODALES
─────────────────────────────────────────── */
let focusPrecedent = null;

function ouvrirModal(id) {
  const modal = document.getElementById(`modal-${id}`);
  if (!modal) return;

  fermerToutesModales(false);
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  document.documentElement.style.overflow = 'hidden';

  focusPrecedent = document.activeElement;
  setTimeout(() => modal.focus(), 60);
}

function fermerModal(id) {
  const modal = document.getElementById(`modal-${id}`);
  if (!modal) return;
  modal.classList.remove('is-open');

  if (id === 'projects') {
    fermerDetailProjet();
  }

  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';

  if (focusPrecedent) {
    try {
      focusPrecedent.focus();
    } catch (_) {}
    focusPrecedent = null;
  }
}

function fermerToutesModales(restaurerOverflow = true) {
  document.querySelectorAll('.modal.is-open').forEach((m) => m.classList.remove('is-open'));
  fermerDetailProjet();
  if (restaurerOverflow && !document.querySelector('.lightbox.is-open')) {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  }
}

// Déclencheurs de modale dans le menu
document.querySelectorAll('.menu-item[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => ouvrirModal(btn.dataset.modal));
});

// Boutons de fermeture de modale
document.querySelectorAll('.modal-close[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => fermerModal(btn.dataset.modal));
});

// Fermeture au clic sur le fond de la modale
document.querySelectorAll('.modal').forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      fermerModal(modal.id.replace('modal-', ''));
    }
  });
});

// Touche Échap
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (document.querySelector('.lightbox.is-open')) {
      fermerLightbox();
    } else if (projectDetail && projectDetail.classList.contains('is-open')) {
      fermerDetailProjet();
    } else {
      fermerToutesModales(true);
    }
  }
});

/* ───────────────────────────────────────────
   6. DÉTAIL D'UN PROJET (OVERLAY FLUIDE DANS LA MODALE PROJETS)
─────────────────────────────────────────── */
const modalProjects     = document.getElementById('modal-projects');
const projectDetail     = document.getElementById('project-detail');
const projectDetailBack = document.getElementById('project-detail-back');
const detailNum         = document.getElementById('project-detail-num');
const detailName        = document.getElementById('project-detail-name');
const detailTags        = document.getElementById('project-detail-tags');
const detailYear        = document.getElementById('project-detail-year');
const detailDesc        = document.getElementById('project-detail-desc');
const detailTools       = document.getElementById('project-detail-tools');
const detailToolsList   = document.getElementById('project-detail-tools-list');
const detailGallery     = document.getElementById('project-detail-gallery');
const detailPhBox       = document.getElementById('project-detail-ph-box');

let _detailLoadToken = 0;

function collecterImagesProjet(item) {
  const sources = [];
  const ajouter = (chaine) => {
    if (!chaine) return;
    chaine.split(',').forEach((s) => {
      const propre = s.trim();
      if (propre && !sources.includes(propre)) {
        sources.push(propre);
      }
    });
  };
  ajouter(item.dataset.img);
  ajouter(item.dataset.imgs);
  return sources;
}

function ouvrirDetailProjet(item) {
  if (!projectDetail) return;

  const token = ++_detailLoadToken;
  const num   = item.dataset.num  || '';
  const name  = item.dataset.name || '';
  const tags  = item.dataset.tags || '';
  const year      = item.dataset.year      || '';
  const desc      = item.dataset.desc      || '';
  const logiciels = item.dataset.logiciels || item.dataset.tools || '';
  const imgs      = collecterImagesProjet(item);

  if (detailNum) {
    detailNum.textContent = num;
    detailNum.style.display = num ? 'block' : 'none';
  }
  if (detailName) detailName.textContent = name;
  if (detailTags) detailTags.textContent = tags;
  if (detailYear) detailYear.textContent = year;
  if (detailDesc) detailDesc.textContent = desc;

  if (detailTools && detailToolsList) {
    detailToolsList.innerHTML = '';
    const outils = logiciels
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (outils.length > 0) {
      outils.forEach((outil) => {
        const li = document.createElement('li');
        li.textContent = outil;
        detailToolsList.appendChild(li);
      });
      detailTools.style.display = 'block';
    } else {
      detailTools.style.display = 'none';
    }
  }

  if (detailGallery) {
    detailGallery.innerHTML = '';

    if (imgs.length === 0) {
      if (detailPhBox) detailPhBox.style.display = 'flex';
    } else {
      if (detailPhBox) detailPhBox.style.display = 'none';
      let remaining = imgs.length;
      let loadedCount = 0;

      imgs.forEach((src) => {
        const img = document.createElement('img');
        img.className = 'project-detail-real-img';
        img.alt = name;
        img.style.display = 'none';
        detailGallery.appendChild(img);

        img.onload = () => {
          if (token !== _detailLoadToken) return;
          img.style.display = 'block';
          loadedCount++;
          if (detailPhBox) detailPhBox.style.display = 'none';
        };

        img.onerror = () => {
          if (token !== _detailLoadToken) return;
          img.remove();
          remaining--;
          if (remaining === 0 && loadedCount === 0 && detailPhBox) {
            detailPhBox.style.display = 'flex';
          }
        };

        img.addEventListener('click', () => ouvrirLightbox(img.src, ''));
        img.src = src;
      });
    }
  }

  if (modalProjects) modalProjects.classList.add('has-detail-open');
  projectDetail.classList.add('is-open');
  if (projectDetailBack) {
    projectDetailBack.classList.add('is-visible');
  }
  projectDetail.scrollTop = 0;
}

function fermerDetailProjet() {
  if (!projectDetail) return;
  _detailLoadToken++;
  projectDetail.classList.remove('is-open');
  if (modalProjects) modalProjects.classList.remove('has-detail-open');
  if (projectDetailBack) {
    projectDetailBack.classList.remove('is-visible');
  }
}

document.querySelectorAll('.project-item').forEach((item) => {
  item.addEventListener('click', () => ouvrirDetailProjet(item));
});

if (projectDetailBack) {
  projectDetailBack.addEventListener('click', fermerDetailProjet);
}

/* ───────────────────────────────────────────
   7. COPIE D'ÉLÉMENTS DANS LA MODALE CONTACT
─────────────────────────────────────────── */
document.querySelectorAll('.copyable[data-copy]').forEach((el) => {
  el.addEventListener('click', () => {
    const texte = el.dataset.copy;
    const hint  = el.querySelector('.copy-hint');

    copierTexte(texte).then(() => {
      if (!hint) return;
      const texteInitial = hint.textContent;
      hint.textContent = '— copié dans le presse-papier';
      setTimeout(() => {
        hint.textContent = texteInitial;
      }, 2000);
    }).catch(console.warn);
  });
});

/* ───────────────────────────────────────────
   8. LIGHTBOX PLEIN ÉCRAN
─────────────────────────────────────────── */
const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose   = document.getElementById('lightbox-close');

function ouvrirLightbox(src, caption) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  if (lightboxCaption) lightboxCaption.textContent = caption || '';
  lightbox.classList.add('is-open');
}

function fermerLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('is-open');
}

// Clic sur les visuels avec de vraies images dans la galerie
document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    if (item.classList.contains('is-placeholder')) return;
    const img = item.querySelector('img');
    if (img && img.getAttribute('src')) {
      ouvrirLightbox(img.src, '');
    }
  });
});

if (lightboxClose) {
  lightboxClose.addEventListener('click', fermerLightbox);
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) fermerLightbox();
  });
}
