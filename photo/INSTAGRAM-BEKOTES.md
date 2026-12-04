# Instagram bekötése (automatikus frissítéssel)

Az oldal a **Behold.so** ingyenes szolgáltatáson keresztül kapja meg a legfrissebb Instagram posztokat. Saját szerver nem kell.

## 0. Előfeltétel: szakmai Instagram fiók
A Behold csak **Üzleti (Business)** vagy **Alkotói (Creator)** fiókot tud bekötni.
Instagram app → Profil → ☰ → *Fiók típusa és eszközök* → *Váltás szakmai fiókra* → **Alkotó**.
Ez ingyenes, és bármikor visszaváltható.

## 1. Behold fiók
1. https://app.behold.so/register → regisztráció (ingyenes).

## 2. Instagram összekötése
1. https://app.behold.so/sources → **+ Add source** → **Basic source** → **Connect**
2. Bejelentkezés az Instagramba, és engedélyezés.
   - Ha nem te vagy a fiók tulajdonosa: másold ki az *Open link* melletti linket, és küldd el Dorottyának, hogy ő nyissa meg.

## 3. JSON feed létrehozása
1. https://app.behold.so/feeds → **Add feed** → **User feed**
2. Válaszd ki a fiókot, a kimenet legyen **JSON**, majd → **Create feed**.
3. A beállításoknál érdemes:
   - *Post types*: a **képek** és az **albumok** (carousel) legyenek bekapcsolva, a reels opcionális (videónál csak a borítóképe jelenik meg).
4. Másold ki a **JSON Feed URL**-t, ami így néz ki: `https://feeds.behold.so/AbCdEf123456`

## 4. Beillesztés az oldalba
A `photo/js/config.js` fájlban:
```js
beholdFeedUrl: "https://feeds.behold.so/AbCdEf123456",
```
Mentés, majd az oldal frissítése, és kész is.

## Kategóriák (szűrő a portfólióban)
A posztok kategóriáját az oldal a hashtagekből és a leírásból találja ki:

| Kategória | Ha a posztban szerepel pl. |
|---|---|
| Páros | `#parosfotozas`, `#jegyesfotozas`, „szerelmem” |
| Csoportos | `#csoportosfotozas`, „barátnők”, „család” |
| Rendezvény | `#rendezveny`, `#szindarab`, „esküvő” |
| Sport | `#sportfotozas`, „meccs”, „verseny” |
| Állatos | `#kutya`, `#macska`, `#allatosfotozas` |
| Portré | minden más |

## Az ingyenes csomag korlátai
| | Ingyenes | Starter (10 $/hó) |
|---|---|---|
| Posztok száma | **6 legfrissebb** | 50 |
| Frissítés | naponta 1× | óránként |
| Lekérés / hó | 1 200 | több |

- **6 poszt:** a régebbi kedvenceket a `localPosts` listába lehet felvenni (képek az `photo/img/` mappába). Ezek a feed után jelennek meg, és a több képes posztok itt is lapozhatók.
- **1 200 lekérés:** a látogató böngészője 6 órára megjegyzi a feedet (`cacheHours`), így egy látogató általában csak 1 lekérést használ el. Ha a keret elfogy, a hónap végéig a saját képek, illetve a mintaképek jelennek meg.

## Élesítés
A feed csak akkor működik, ha az oldal **weben van** (vagy helyi szerverről fut). Ha a HTML fájlt dupla kattintással nyitod meg, a böngésző nem engedi a lekérést.
Ingyenes tárhely például: **Netlify Drop** (a mappát rá kell húzni az app.netlify.com/drop oldalra) vagy **GitHub Pages**.
Élesítés után a Behold feed beállításainál a *domain whitelist*-be érdemes beírni az oldal címét, hogy más ne használhassa a keretet.
