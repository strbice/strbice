# 🏥 Zdravotnicek.cz - Instalační návod pro Windows

## ✅ Co budeš potřebovat:

1. **Node.js** - https://nodejs.org (stáhni LTS verzi)
2. **Git** - https://git-scm.com/download/win (volitelné, pokud chceš stahovat přes Git)
3. **Textový editor** - VS Code doporučuji: https://code.visualstudio.com

---

## 📦 Způsob 1: Stažení přes ZIP (NEJJEDNODUŠŠÍ)

### Krok 1: Stáhnout ZIP
- V Claude Code najdi v levém panelu složku `public/download/`
- Klikni pravým tlačítkem na `zdravotnicek-eshop.zip`
- Vyber "Download"

### Krok 2: Rozbalit
- Pravé tlačítko na staženém ZIPu → "Rozbalit vše"
- Vytvoř novou složku např. `C:\projekty\zdravotnicek`

### Krok 3: Otevřít příkazový řádek
- Stiskni **Windows + R**
- Napiš: `cmd` a stiskni Enter
- Přejdi do složky projektu:
  ```
  cd C:\projekty\zdravotnicek
  ```

### Krok 4: Nainstalovat závislosti
```
npm install
```
(Počkej 1-2 minuty, stáhne se hodně souborů)

### Krok 5: Spustit web
```
npm run dev
```

### Krok 6: Otevřít v prohlížeči
Otevři Firefox a jdi na:
```
http://localhost:3000
```

**HOTOVO! Web běží na tvém počítači! 🎉**

---

## 🌐 Způsob 2: Stažení přes Git

### Krok 1: Nainstaluj Git
- Stáhni z: https://git-scm.com/download/win
- Nainstaluj (vše "Next")

### Krok 2: Otevři Git Bash
- Pravé tlačítko na ploše → "Git Bash Here"

### Krok 3: Naklonuj repository
```bash
git clone https://github.com/TVOJE_UZIVATELSKE_JMENO/strbice.git
cd strbice
git checkout claude/explain-code-basics-01JzQjccxneBT4ozHRUW47cw
```

### Krok 4: Instalace a spuštění
```bash
npm install
npm run dev
```

### Krok 5: Otevři prohlížeč
```
http://localhost:3000
```

---

## 🚀 Nahrání na server

### Pro Apache/Nginx server:

1. **Vytvoř production build:**
   ```
   npm run build
   ```

2. **Najdi složku `.next`** - to je hotová aplikace

3. **Nahraj celý projekt na server** (ne jen .next!)

4. **Na serveru spusť:**
   ```
   npm install --production
   npm start
   ```

### Pro Vercel (ZDARMA hosting):

1. Jdi na **https://vercel.com**
2. Přihlas se přes GitHub
3. Klikni "Add New Project"
4. Import tvého Git repository
5. Klikni "Deploy"
6. Za 2 minuty máš živou URL!

### Pro Netlify:

1. Jdi na **https://netlify.com**
2. Přihlas se přes GitHub
3. "Add new site" → "Import an existing project"
4. Vyber repository
5. Build command: `npm run build`
6. Publish directory: `.next`

---

## 📋 Struktura projektu

```
zdravotnicek/
├── app/                    # Stránky webu
│   ├── page.tsx           # Homepage
│   ├── produkty/          # Stránka s produkty
│   ├── produkt/[id]/      # Detail produktu
│   ├── kosik/             # Nákupní košík
│   └── objednavka/        # Checkout
├── components/            # Komponenty (Header, Footer, atd.)
├── lib/                   # Logika (CartContext, data)
├── public/                # Statické soubory
└── package.json           # Závislosti projektu
```

---

## ⚠️ Časté problémy

### "npm: command not found"
→ Node.js není nainstalovaný. Stáhni z nodejs.org

### Port 3000 již používán
→ Spusť na jiném portu:
```
npx next dev -p 3001
```

### Nelze najít modul
→ Spusť znovu:
```
npm install
```

### Build chyby
→ Smaž složky a znovu:
```
rmdir /s /q node_modules .next
npm install
npm run build
```

---

## 📞 Podpora

Pokud máš problém:
1. Zkontroluj, že máš Node.js 18 nebo novější: `node --version`
2. Smaž `node_modules` a spusť `npm install` znovu
3. Restartuj počítač

---

## 🎯 Co obsahuje tento e-shop:

✅ Homepage s produkty
✅ Stránka se všemi produkty
✅ Detail produktu
✅ Funkční košík
✅ Checkout formulář
✅ Responzivní design
✅ 8 vzorových zdravotních pomůcek

**Technologie:**
- Next.js 14
- TypeScript
- Tailwind CSS
- React Context API

---

**Vytvořeno pomocí Claude Code**

Hodně štěstí s projektem! 🚀
