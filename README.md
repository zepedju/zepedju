# AutoPlac

Statični sajt za oglase automobila (jedan fajl: `index.html`).

## Objava na GitHub Pages
1. Napravi repozitorij na github.com (npr. `autoplac`), javni.
2. Otpremi `index.html` i `README.md` (Add file → Upload files).
3. Settings → Pages → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)` → Save.
4. Nakon minut-dva sajt je na `https://TVOJE-IME.github.io/autoplac/`.

## Da svi vide oglase (Supabase, besplatno)
1. Napravi nalog i projekat na supabase.com.
2. SQL Editor → zalijepi sadržaj `supabase.sql` → Run.
3. Project Settings → API: kopiraj *Project URL* i *anon public* ključ.
4. U `index.html` upiši ih na vrhu u `const SB_URL="...",SB_KEY="...";` i ponovo otpremi fajl na GitHub.

Oglasi se osvježavaju svakih nekoliko sekundi. Pravila su otvorena (svako može čitati i pisati), pa je ovo dovoljno za početak, ali ne i za ozbiljnu zaštitu naloga.

## Važno
Nalozi i oglasi se trenutno čuvaju u `localStorage`, pa svaki posjetilac vidi samo svoje podatke.
Za zajedničke oglase potrebna je prava baza (Supabase ili Firebase) umjesto bloka na vrhu `index.html`.
Nalog `admin` / `admin` je ugrađen u kod i vidljiv svima; promijeni ga prije javnog objavljivanja.
