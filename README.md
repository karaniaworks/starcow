# Starcow

Application mobile Expo (React Native) avec trois onglets : **Accueil**, **Explorer** et **Profil**.
Thème sombre avec accent jaune (`#FFD60A`), sans librairie de navigation : les onglets sont gérés avec un simple `useState` dans `App.js`.

## Lancer le projet

### Avec Expo Go

```bash
npm install
npx expo start
```

Scannez le QR code avec l'app **Expo Go** (Android) ou l'appareil photo (iOS).

### Sur Snack

1. Ouvrez [snack.expo.dev](https://snack.expo.dev).
2. Collez le contenu de `App.js`.
3. Ajoutez les dépendances `expo-status-bar` et `react-native-safe-area-context` si Snack le demande.

## Structure

| Fichier | Rôle |
| --- | --- |
| `App.js` | Thème, écrans (Accueil, Explorer, Profil) et barre d'onglets |
| `index.js` | Point d'entrée (`registerRootComponent`) |
| `app.json` | Configuration Expo (nom, mode sombre, couleur de fond) |
| `package.json` | Dépendances (Expo SDK 58) |

## Personnaliser

Les couleurs sont regroupées dans l'objet `theme` en haut de `App.js`.
Pour ajouter un onglet : ajoutez une entrée dans `TABS`, créez le composant d'écran et affichez-le dans `App` selon la valeur de `tab`.
