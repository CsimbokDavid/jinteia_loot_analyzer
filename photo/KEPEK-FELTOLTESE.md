# Új poszt hozzáadása a portfólióhoz

Minden almappa a `photo/img/` mappában **egy lapozható poszt** az oldalon. Kódot nem kell hozzá módosítani.

## Lépések
1. Hozz létre egy új mappát a `photo/img/` mappában, a meglévőknél **nagyobb sorszámmal**, például `13-nyari-portre`.
   - A legnagyobb sorszámú mappa jelenik meg **elsőként**, úgy, mint az Instán a legfrissebb poszt.
2. Másold bele a képeket. A **lapozási sorrendet a fájlnév adja**, ezért érdemes így elnevezni őket: `01.jpg`, `02.jpg`, `03.jpg`, …
   - Az első kép lesz a rácsban látható borítókép.
3. (Nem kötelező) Készíts egy `desc.txt` fájlt a mappába:
   ```
   Nyári portré a Margitszigeten
   kategoria: portre
   link: https://www.instagram.com/p/XXXXXXXXXXX/
   ```
   - **1. sor:** a poszt leírása.
   - **kategoria:** `portre`, `paros`, `eskuvo`, `csoport`, `rendezveny`, `auto`, `sport` vagy `allat`. Ha nem adod meg, a leírás alapján találja ki.
   - **link:** a „Megnézem az Instagramon” gomb címe. Ha nem adod meg, a profilra mutat.
   - Mentéskor **UTF-8** kódolást használj, hogy az ékezetek jók legyenek. A Jegyzettömb alapból így ment.
4. Commit és push. A GitHub Pages pár perc alatt frissül.

## Hogyan találja meg az oldal a mappákat?
- **Élő oldalon (GitHub Pages):** a GitHub API-tól kéri le a repó fájllistáját. Az olvasott ágat a `photo/js/config.js` `github.branch` beállítása adja meg (alapból `main`). A látogató böngészője a listát 60 percig megjegyzi, ezért egy új poszt legfeljebb ennyi idő múlva jelenik meg annál, aki már járt az oldalon.
- **Helyi gépen:** a `python -m http.server` mappalistáját olvassa. Ha a HTML fájlt dupla kattintással nyitod meg, ez nem működik.

## Átnevezés, törlés
- Ha egy posztot hátrébb vagy előrébb szeretnél tenni, nevezd át a mappa sorszámát.
- Ha egy posztot el akarsz tüntetni, töröld a mappát. Egy üres mappa, amelyben nincs kép, nem jelenik meg.
