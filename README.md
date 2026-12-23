# 🎓 EnglishPrep

Application web de **préparation aux tests d'anglais** (lecture, vocabulaire, grammaire)
avec modèle **freemium**. Application indépendante — non affiliée à ETS.

## ✨ Fonctionnalités

- **📖 Lecture** — 4 textes avec questions de compréhension et explications
- **📚 Vocabulaire** — 30 questions (synonymes, antonymes, mots en contexte)
- **✏️ Grammaire** — 25 questions (temps, articles, prépositions, structures)
- **🔊 Prononciation vocale** américaine des questions et réponses
- **🎯 Correction immédiate** avec explication de chaque réponse
- **🎲 Quiz mixte** aléatoire de 10 questions
- **📊 Progression sauvegardée** — sections, questions, score, série de jours 🔥
- **📱 Installable** sur l'écran d'accueil (PWA)

## 👑 Modèle freemium

| Version | Contenu |
|---|---|
| **Gratuit** | Vocabulaire (30 questions) + quiz mixte de base |
| **Premium** | Toutes les sections : Lecture + Grammaire + Vocabulaire |

### Activer le Premium

1. Payez sur **MTN MoMo : +229 01 96 62 20 47** ou **Moov Money : +229 01 94 77 61 14**
2. Recevez votre clé d'activation (format `PREP-XXXX-XXXX`)
3. Dans l'app : **Profil → collez votre clé → Activer ma licence**

## 🚀 Utilisation

Ouvrez `index.html` dans un navigateur moderne, ou hébergez ce dossier sur
GitHub Pages, Netlify, Vercel... Sur iPhone : Safari → Partager →
**Sur l'écran d'accueil**.

## 📁 Structure

```
├── index.html              Page principale
├── css/styles.css          Styles & animations
├── js/data.js              Banque de questions originales
├── js/license.js           Système de licence (SHA-256)
├── js/app.js               Logique (quiz, TTS, progression)
├── assets/logo.svg         Icône
├── manifest.webmanifest    Configuration PWA
├── tools/generer-cles.js   Générateur de clés (vendeur)
└── README.md
```

## 🔧 Pour le vendeur : générer de nouvelles clés

```bash
node tools/generer-cles.js 5
```

## ⚖️ Note légale

EnglishPrep est une application indépendante de préparation aux tests
d'anglais. Elle n'est ni affiliée ni approuvée par ETS. Le nom "TOEFL"
est une marque déposée d'ETS et n'est pas utilisé dans cette application.
Tout le contenu est original.
