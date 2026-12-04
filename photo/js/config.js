/* ============================================================
   INSTAGRAM BEÁLLÍTÁSOK – csak ezt a fájlt kell szerkeszteni
   Részletes útmutató: photo/INSTAGRAM-BEKOTES.md
   ============================================================

   Sorrend: 1) Behold feed (+ mappás és saját képek a végén)
            2) mappás posztok (photo/img/<mappa>/) + localPosts
            3) kézzel beágyazott Instagram posztok
            4) demó mintaképek, ha semmi nincs kitöltve
   ============================================================ */

window.SITE_CONFIG = {
  instagramHandle: "throughdorothyslens",

  // MAPPÁS POSZTOK – minden almappa a photo/img/-ben 1 lapozható poszt.
  // Új poszt: új mappa (pl. "13-nyari-portre") képekkel + desc.txt, commit, push.
  //   desc.txt:  1. sor = leírás
  //              kategoria: portre | paros | eskuvo | csoport | rendezveny | auto | sport | allat
  //              link: https://www.instagram.com/p/XXXXXXXXXXX/   (nem kötelező)
  postsFolder: "photo/img/",
  folderOrder: "desc",          // "desc": a legnagyobb számú mappa kerül előre
  // Élő oldalon (GitHub Pages) innen olvassa ki a mappák listáját:
  github: { owner: "CsimbokDavid", repo: "jinteia_loot_analyzer", branch: "main" },
  folderCacheMinutes: 60,       // ennyi ideig jegyzi meg a látogató böngészője

  // 1) AUTOMATIKUS: a Behold.so-ban kapott JSON feed link, pl.
  //    "https://feeds.behold.so/AbCdEf123456"
  beholdFeedUrl: "",

  // Ennyi óráig a látogató böngészője megjegyzi a feedet, így nem
  // fogy feleslegesen az ingyenes Behold keret (1 200 lekérés / hó).
  // A Behold ingyenesen amúgy is csak naponta 1x frissül.
  cacheHours: 6,

  // SAJÁT KÉPEK: a Behold ingyenes csomag csak a 6 legfrissebb posztot
  // adja – ezeket a régebbi kedvenceket a feed UTÁN teszi a portfólióba.
  // (A mappás megoldás egyszerűbb – ez csak kézi, egyedi esetekre kell.)
  // cat: portre | paros | eskuvo | csoport | rendezveny | auto | sport | allat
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
