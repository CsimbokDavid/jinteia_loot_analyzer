/* ============================================================
   INSTAGRAM BEÁLLÍTÁSOK – csak ezt a fájlt kell szerkeszteni
   Részletes útmutató: photo/INSTAGRAM-BEKOTES.md
   ============================================================

   Sorrend: 1) Behold feed (+ saját képek a végén)
            2) csak saját képek
            3) kézzel beágyazott Instagram posztok
            4) demó mintaképek, ha semmi nincs kitöltve
   ============================================================ */

window.SITE_CONFIG = {
  instagramHandle: "throughdorothyslens",

  // 1) AUTOMATIKUS: a Behold.so-ban kapott JSON feed link, pl.
  //    "https://feeds.behold.so/AbCdEf123456"
  beholdFeedUrl: "",

  // Ennyi óráig a látogató böngészője megjegyzi a feedet, így nem
  // fogy feleslegesen az ingyenes Behold keret (1 200 lekérés / hó).
  // A Behold ingyenesen amúgy is csak naponta 1x frissül.
  cacheHours: 6,

  // SAJÁT KÉPEK: a Behold ingyenes csomag csak a 6 legfrissebb posztot
  // adja – ezeket a régebbi kedvenceket a feed UTÁN teszi a portfólióba.
  // Képek az photo/img/ mappába; a több képes posztok itt is lapozhatók.
  // cat: portre | paros | csoport | rendezveny | sport | allat
  localPosts: [
    // {
    //   caption: "Naplemente a réten",
    //   cat: "paros",
    //   images: ["photo/img/paros-1.jpg", "photo/img/paros-2.jpg", "photo/img/paros-3.jpg"],
    //   link: "https://www.instagram.com/p/XXXXXXXXXXX/"   // nem kötelező
    // },
  ],

  // 3) KÉZI BEÁGYAZÁS (ha nincs Behold és saját kép):
  //    ["https://www.instagram.com/p/XXXXXXXXXXX/", ...]
  instagramPosts: [],

  // Hány poszt jelenjen meg a főoldali előnézetben
  homePreviewCount: 6,
};
