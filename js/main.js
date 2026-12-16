/* Demo-Entwurf von Bleron Mustafa, nicht die offizielle Website */
/* Coiffeur Viktoria: Offen-Hinweis, Wochenband, Fotostreifen, Terminwunsch */
window.__seite = function (h) {
  "use strict";
  var ruhig = h.ruhig.matches;
  var plan = { 1: ["08:00", "18:30"], 2: ["08:00", "18:30"], 3: ["08:00", "18:30"], 4: ["08:00", "18:30"], 5: ["08:00", "18:30"] };
  var inMin = function (s) { var p = s.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); };
  var jetztCH = function () {
    var teile = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Zurich", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var w = {};
    teile.forEach(function (t) { w[t.type] = t.value; });
    return { tag: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(w.weekday), min: parseInt(w.hour, 10) % 24 * 60 + parseInt(w.minute, 10) };
  };

  /* Nur wenn offen: «Jetzt geöffnet, bis 18.30 Uhr» (kein Geschlossen-Hinweis) */
  var status = document.querySelector("[data-offen]");
  var START = 7 * 60, ENDE = 20 * 60;
  var woche = document.querySelector(".woche");
  var pruefen = function () {
    var j = jetztCH(), f = plan[j.tag];
    var offen = f && j.min >= inMin(f[0]) && j.min < inMin(f[1]);
    if (status) {
      status.hidden = !offen;
      if (offen) status.textContent = "Jetzt geöffnet, bis " + f[1].replace(":", ".") + " Uhr";
    }
    if (woche) {
      var alt = woche.querySelector(".woche__jetzt");
      if (alt) alt.remove();
      var band = woche.querySelector("li.ist-heute .woche__band");
      if (band && j.min > START && j.min < ENDE) {
        var strich = document.createElement("span");
        strich.className = "woche__jetzt";
        strich.style.left = ((j.min - START) / (ENDE - START) * 100).toFixed(2) + "%";
        band.appendChild(strich);
      }
    }
  };
  window.setTimeout(pruefen, 30);
  window.setInterval(pruefen, 60000);

  /* Wochenband füllt sich, sobald es sichtbar ist */
  if (woche) {
    if ("IntersectionObserver" in window && !ruhig) {
      var io = new IntersectionObserver(function (e) {
        if (e[0].isIntersecting) { woche.classList.add("ist-gefuellt"); io.disconnect(); }
      }, { threshold: 0.3 });
      io.observe(woche);
    } else {
      woche.classList.add("ist-gefuellt");
    }
  }

  /* Fotostreifen läuft langsam durch */
  var streifen = document.querySelector(".streifen");
  var liste = streifen && streifen.querySelector(".streifen__liste");
  var knopf = document.querySelector(".streifen__knopf");
  if (liste && !ruhig) {
    var originale = h.alle("li", liste);
    originale.forEach(function (li) {
      var kopie = li.cloneNode(true);
      kopie.setAttribute("aria-hidden", "true");
      var bild = kopie.querySelector("img");
      if (bild) bild.alt = "";
      liste.appendChild(kopie);
    });
    liste.removeAttribute("tabindex");
    liste.setAttribute("aria-label", "Fotos rund ums Haar, laufen automatisch durch");
    streifen.style.setProperty("--streifen-dauer", (originale.length * 7) + "s");
    var luecke = function () { streifen.style.setProperty("--streifen-luecke", (parseFloat(window.getComputedStyle(liste).columnGap) || 0) + "px"); };
    luecke();
    window.addEventListener("resize", luecke);
    streifen.classList.add("streifen--laeuft");
    if (knopf) {
      knopf.hidden = false;
      knopf.addEventListener("click", function () {
        var pause = streifen.classList.toggle("streifen--pause");
        knopf.setAttribute("aria-pressed", pause ? "true" : "false");
        knopf.textContent = pause ? "Weiterlaufen" : "Anhalten";
      });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { liste.style.animationPlayState = e[0].isIntersecting ? "" : "paused"; }).observe(streifen);
    }
  }

  /* Terminwunsch: nur Montag bis Freitag, nicht in der Vergangenheit */
  var form = document.querySelector("form[data-termin]");
  if (form) {
    var tag = form.querySelector("#t-tag");
    var zeit = form.querySelector("#t-zeit");
    var heute = new Date();
    var iso = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    tag.min = iso(heute);
    var fehler = function (feld, text) {
      var el = document.getElementById(feld.id + "-fehler");
      if (el) el.textContent = text;
      feld.setAttribute("aria-invalid", text ? "true" : "false");
    };
    form.addEventListener("submit", function (e) {
      fehler(tag, "");
      if (!tag.value) return;
      var teile = tag.value.split("-");
      var d = new Date(parseInt(teile[0], 10), parseInt(teile[1], 10) - 1, parseInt(teile[2], 10));
      var meldung = form.querySelector("[data-meldung]");
      var stopp = function (text) {
        e.preventDefault();
        e.stopImmediatePropagation();
        fehler(tag, text);
        if (meldung) { meldung.textContent = "Bitte die markierten Felder prüfen."; meldung.classList.remove("ist-gut"); }
        tag.focus();
      };
      if (tag.value < tag.min) { stopp("Bitte einen Tag ab heute wählen."); return; }
      if (!plan[d.getDay()]) { stopp("Samstag und Sonntag ist der Salon geschlossen. Bitte einen Tag von Montag bis Freitag wählen."); return; }
      var wochentag = new Intl.DateTimeFormat("de-CH", { weekday: "long" }).format(d);
      form.setAttribute("data-betreff", "Terminwunsch Coiffeur Viktoria – " + wochentag + ", " + teile[2] + "." + teile[1] + "." + teile[0] + (zeit.value ? ", " + zeit.value : ""));
      form.setAttribute("data-tag-text", wochentag + ", " + teile[2] + "." + teile[1] + "." + teile[0]);
    }, true);
    form.__mailText = function () {
      var wert = function (id) { var f = form.querySelector(id); return f ? (f.value || "").trim() : ""; };
      var z = ["Guten Tag", "", "ich möchte gerne einen Termin vereinbaren.", "", "WUNSCHTERMIN"];
      z.push("Leistung: " + wert("#t-leistung"));
      z.push("Tag: " + form.getAttribute("data-tag-text"));
      z.push("Tageszeit: " + (wert("#t-zeit") || "egal"));
      if (wert("#t-was")) z.push("Bemerkung: " + wert("#t-was"));
      z.push("", "KONTAKT", "Name: " + wert("#t-name"), "Telefon: " + wert("#t-tel"));
      if (wert("#t-mail")) z.push("E-Mail: " + wert("#t-mail"));
      z.push("", "Bitte bestätigen Sie mir den Termin kurz.", "", "Freundliche Grüsse", wert("#t-name"), "");
      return z.join("\n");
    };
  }

  /* Leistung wählen: Knopf füllt das Formular vor */
  var wahl = document.querySelector("#t-leistung");
  h.alle("[data-leistung]").forEach(function (k) {
    k.addEventListener("click", function () {
      if (!wahl) return;
      wahl.value = k.getAttribute("data-leistung");
      wahl.setAttribute("aria-invalid", "false");
      var f = document.getElementById("t-leistung-fehler");
      if (f) f.textContent = "";
      var formular = wahl.form;
      if (formular && !ruhig) {
        formular.classList.remove("ist-gewaehlt");
        void formular.offsetWidth;
        formular.classList.add("ist-gewaehlt");
      }
      window.setTimeout(function () { wahl.focus({ preventScroll: true }); }, ruhig ? 0 : 700);
    });
  });

  /* Bildband: Bild bewegt sich beim Scrollen langsamer als die Seite */
  var band = document.querySelector("[data-parallax]");
  var bandBild = band && band.querySelector("img");
  if (bandBild && !ruhig) {
    var laeuft = false;
    var setzen = function () {
      laeuft = false;
      var r = band.parentNode.getBoundingClientRect();
      var vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      var mitte = (r.top + r.height / 2 - vh / 2) / vh;
      bandBild.style.transform = "translate3d(0," + (mitte * -9).toFixed(2) + "%,0)";
    };
    window.addEventListener("scroll", function () { if (!laeuft) { laeuft = true; window.requestAnimationFrame(setzen); } }, { passive: true });
    window.addEventListener("resize", setzen);
    setzen();
  }
};
/* Demo-Entwurf von Bleron Mustafa, nicht die offizielle Website */
/* Eigenes JavaScript ohne Bibliotheken. Alle Inhalte sind auch ohne JavaScript sichtbar. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var ruhig = window.matchMedia("(prefers-reduced-motion: reduce)");

  function bereit(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }
  function alle(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  bereit(function () {
    var kopf = document.querySelector(".kopf");
    var hero = document.querySelector(".hero");

    /* Hero: Einstieg erst, wenn das Bild da ist */
    if (hero) {
      var bild = hero.querySelector("img");
      var los = function () { window.requestAnimationFrame(function () { hero.classList.add("ist-da"); }); };
      if (bild && !bild.complete) {
        bild.addEventListener("load", los, { once: true });
        bild.addEventListener("error", los, { once: true });
        window.setTimeout(los, 1400);
      } else { los(); }
    }

    /* Kopfzeile: über dem Hero transparent, danach mit Fläche */
    if (kopf) {
      var geplant = false;
      var pruefen = function () {
        geplant = false;
        var grenze = hero ? Math.max(40, hero.offsetHeight - kopf.offsetHeight - 10) : -1;
        kopf.classList.toggle("ist-fest", window.pageYOffset > grenze);
        kopf.classList.toggle("ist-gescrollt", window.pageYOffset > 8);
        document.body.classList.toggle("nach-hero", window.pageYOffset > grenze);
      };
      window.addEventListener("scroll", function () {
        if (!geplant) { geplant = true; window.requestAnimationFrame(pruefen); }
      }, { passive: true });
      window.addEventListener("resize", pruefen);
      pruefen();
    }

    /* Handy-Menü */
    var knopf = document.querySelector(".menu-knopf");
    var menu = document.getElementById("menu");
    if (knopf && menu) {
      var text = knopf.querySelector(".menu-knopf__text");
      var offen = function () { return knopf.getAttribute("aria-expanded") === "true"; };
      var zu = function (fokus) {
        knopf.setAttribute("aria-expanded", "false");
        menu.classList.remove("ist-offen");
        document.body.classList.remove("menu-offen");
        if (text) text.textContent = "Menü";
        window.setTimeout(function () { if (!offen()) menu.hidden = true; }, 380);
        if (fokus !== false) knopf.focus();
      };
      var auf = function () {
        menu.hidden = false;
        window.requestAnimationFrame(function () { menu.classList.add("ist-offen"); });
        knopf.setAttribute("aria-expanded", "true");
        document.body.classList.add("menu-offen");
        if (text) text.textContent = "Schliessen";
        var erster = menu.querySelector("a[href]");
        if (erster) window.setTimeout(function () { erster.focus(); }, 60);
      };
      knopf.addEventListener("click", function () { if (offen()) zu(); else auf(); });
      menu.addEventListener("click", function (e) { if (e.target.closest("a")) zu(false); });
      document.addEventListener("keydown", function (e) {
        if (!offen()) return;
        if (e.key === "Escape") { e.preventDefault(); zu(); return; }
        if (e.key === "Tab") {
          var f = [knopf].concat(alle("a[href], button", menu));
          var i = f.indexOf(document.activeElement);
          if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
          else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
        }
      });
      window.matchMedia("(min-width: 62em)").addEventListener("change", function (m) { if (m.matches && offen()) zu(false); });
    }

    /* Einblenden beim Scrollen (nur transform und opacity) */
    var teile = alle("[data-zeige]");
    if ("IntersectionObserver" in window && !ruhig.matches && teile.length) {
      root.classList.add("zeige-bereit");
      var io = new IntersectionObserver(function (eintraege) {
        eintraege.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("ist-sichtbar"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      teile.forEach(function (t) { io.observe(t); });
    } else {
      teile.forEach(function (t) { t.classList.add("ist-sichtbar"); });
    }

    /* Aktiver Abschnitt in der Navigation */
    var navLinks = alle(".nav a[href^='#']");
    if ("IntersectionObserver" in window && navLinks.length) {
      var karte = {};
      navLinks.forEach(function (a) { var z = document.getElementById(a.getAttribute("href").slice(1)); if (z) karte[z.id] = a; });
      var nio = new IntersectionObserver(function (eintraege) {
        eintraege.forEach(function (e) {
          if (e.isIntersecting && karte[e.target.id]) {
            navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
            karte[e.target.id].setAttribute("aria-current", "true");
          }
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(karte).forEach(function (id) { nio.observe(document.getElementById(id)); });
      window.addEventListener("scroll", function () {
        if (window.pageYOffset < window.innerHeight * 0.5) navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
      }, { passive: true });
    }

    /* Öffnungszeiten: «jetzt offen» nach Schweizer Zeit.
       data-zeiten='{"1":[["07:30","12:00"],["13:30","18:00"]], ...}'  (0 = Sonntag) */
    alle("[data-zeiten]").forEach(function (el) {
      var plan;
      try { plan = JSON.parse(el.getAttribute("data-zeiten")); } catch (e) { return; }
      var ausgabe = el.querySelector("[data-status]");
      var tagZeile = function (tag) { return el.querySelector("[data-tag='" + tag + "']"); };
      var jetztCH = function () {
        var teile = new Intl.DateTimeFormat("de-CH", { timeZone: "Europe/Zurich", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
        var w = {}, i;
        for (i = 0; i < teile.length; i++) w[teile[i].type] = teile[i].value;
        var tage = { "So": 0, "Mo": 1, "Di": 2, "Mi": 3, "Do": 4, "Fr": 5, "Sa": 6 };
        var kurz = (w.weekday || "").replace(".", "").slice(0, 2);
        return { tag: tage[kurz], min: parseInt(w.hour, 10) % 24 * 60 + parseInt(w.minute, 10) };
      };
      var inMin = function (s) { var p = s.split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); };
      var aktualisieren = function () {
        var j = jetztCH();
        alle("[data-tag]", el).forEach(function (z) { z.classList.remove("ist-heute"); });
        var heute = tagZeile(j.tag);
        if (heute) heute.classList.add("ist-heute");
        if (!ausgabe) return;
        var fenster = plan[String(j.tag)] || [];
        var offenBis = null, naechste = null;
        fenster.forEach(function (f) {
          var a = inMin(f[0]), b = inMin(f[1]);
          if (j.min >= a && j.min < b) offenBis = f[1];
          else if (j.min < a && naechste === null) naechste = f[0];
        });
        if (offenBis) { ausgabe.textContent = "Jetzt geöffnet, bis " + offenBis + " Uhr"; el.classList.add("ist-offen"); }
        else { ausgabe.textContent = naechste ? "Jetzt geschlossen, heute wieder ab " + naechste + " Uhr" : "Jetzt geschlossen"; el.classList.remove("ist-offen"); }
      };
      aktualisieren();
      window.setInterval(aktualisieren, 60000);
    });

    /* Anfrage-Formular: prüft die Eingaben und öffnet eine fertige E-Mail.
       Es werden keine Daten an einen Server geschickt. */
    alle("form[data-mailto]").forEach(function (form) {
      var meldung = form.querySelector("[data-meldung]");
      var zeigen = function (t, gut) {
        if (!meldung) return;
        meldung.textContent = t;
        meldung.classList.toggle("ist-gut", !!gut);
      };
      form.setAttribute("novalidate", "");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var falle = form.querySelector("[data-falle]");
        if (falle && falle.value) { form.reset(); zeigen("Danke.", true); return; }
        var fehler = null;
        alle("input, textarea, select", form).forEach(function (f) {
          if (f.hasAttribute("data-falle")) return;
          var feldFehler = "";
          var wert = (f.value || "").trim();
          if (f.type === "checkbox") { if (f.required && !f.checked) feldFehler = "Bitte bestätigen."; }
          else if (f.required && !wert) feldFehler = "Bitte ausfüllen.";
          else if (wert && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(wert)) feldFehler = "Bitte eine gültige E-Mail-Adresse eingeben.";
          else if (wert && f.type === "tel" && !/^[+0-9 ()\/-]{7,20}$/.test(wert)) feldFehler = "Bitte eine gültige Telefonnummer eingeben.";
          else if (f.maxLength > 0 && wert.length > f.maxLength) feldFehler = "Text ist zu lang.";
          var hinweis = document.getElementById(f.id + "-fehler");
          if (hinweis) hinweis.textContent = feldFehler;
          f.setAttribute("aria-invalid", feldFehler ? "true" : "false");
          if (feldFehler && !fehler) fehler = f;
        });
        if (fehler) { zeigen("Bitte die markierten Felder prüfen."); fehler.focus(); return; }
        var zeilen = [];
        alle("[data-mail-feld]", form).forEach(function (f) {
          var w = (f.value || "").trim();
          if (w) zeilen.push(f.getAttribute("data-mail-feld") + ": " + w);
        });
        var betreff = form.getAttribute("data-betreff") || "Anfrage über die Website";
        var link = "mailto:" + form.getAttribute("data-mailto") + "?subject=" + encodeURIComponent(betreff) + "&body=" + encodeURIComponent(typeof form.__mailText === "function" ? form.__mailText() : zeilen.join("\n") + "\n");
        zeigen("Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht. Bitte dort auf «Senden» klicken.", true);
        window.location.href = link;
      });
    });

    /* Jahr im Fuss */
    alle("[data-jahr]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

    if (typeof window.__seite === "function") window.__seite({ ruhig: ruhig, alle: alle });
  });
})();
