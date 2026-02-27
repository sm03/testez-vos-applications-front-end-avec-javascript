# Nightwatch

Module recommandé pour le test E2E (*).

Lien site officiel : [Nightwatch.js](https://nightwatchjs.org).

## Configuration d'après le cours OpenClassrooms

Créer un répertoire nightwatch à la racine avec les tests E2E, par exemple ici `nightwatch/hello_world_test.js` dont le but est de chercher 'hello world' sur le moteur de recherche DuckDuckGo, de naviguer les résultats jusqu'à la page Wikipedia dédiée. Bien évidemment, en fonction du ranking, etc. ce test peut ne plus fonctionner.

Ajouter, en adaptant les versions notamment des drivers de Chrome et de Firefox utilisées, dans le package.json du projet:

```
"devDependencies": {
    .. / ..
    "chromedriver": "^91.0.1",
    "geckodriver": "^2.0.0",
    "nightwatch": "^1.7.6"
  }
  ```

Créer un fichier nightwatch.json (*) au même niveau, qui spécifie le dossier source à tester, le driver et le navigateur, par exemple pour Firefox:

```
{
  "src_folders" : ["nightwatch"],

  "webdriver" : {
    "start_process": true,
    "server_path": "node_modules/.bin/geckodriver",
    "port": 9515
  },

  "test_settings" : {
    "default" : {
      "desiredCapabilities": {
        "browserName": "firefox"
      }
    }
  }
}
```

Une fois les dépendances requises installées grâce au package.json via `npm i`, e test peut être lancé avec `node_modules/.bin/nightwatch`.

Le résultat est un échec, une installation propre telle que stipulée sur le site de Nightwatch est à prévoir (**).

Edit:
>L'erreur disparaît en supprimant la ligne `"type": "module"` du package.json. Cependant une autre erreur apparaît, même après ouverture du port 9515 spécifié.

(*) Cf.sur [GitHub](https://github.com/sm03/testez-vos-applications-front-end-avec-javascript/tree/partie-4/chapitre-2-a) (implémenté sur la présente branche).

(**) Installation de Nightwatch d'après le [site officiel](https://nightwatchjs.org/guide/quickstarts/create-and-run-a-nightwatch-test.html).

## Configuration d'après le site officiel

### Installation dans un projet existant

1.  Commande: `npm init nightwatch` (choix de `y` au prompt d'installation de `create-nightwatch`).

2.  Choix du test E2E

3.  Choix du langage: JavaScript / default

4.  Choix du navigateur cible: Firefox et Chrome

5.  Nom du dossier source des fichiers de test: nightwatch

6.  URL de base du projet: (http://localhost) (valeur par défaut)

7.  Lieu de lancements des tests Nightwatch: On localhost (valeur par défaut)

8.  Autoriser Nightwatch à la collecte d'informations anonymes: `n`

9.  Configurer les tests également pour des appareils mobiles: No, skip for now (valeur par défaut)

### Résultat affiché dans le terminal

```
Generating example files...
Examples already exists at 'nightwatch'. Skipping... 

Generating template files...
✔ Success! Generated some templates files at 'nightwatch/templates'.

Generating a configuration file based on your responses...

✔ Success! Configuration file generated at: "/testez-vos-applications-front-end-avec-javascript/nightwatch.conf.js".


📃 TEMPLATE TESTS 

To get started, checkout the following templates. Skip/delete them if you are an experienced user.
  1. Title Assertion (nightwatch/templates/titleAssertion.js)
  2. Login (nightwatch/templates/login.js)

✨ SETUP COMPLETE
  Nightwatch:
    version: 1.7.13
    changelog: https://github.com/nightwatchjs/nightwatch/releases/tag/v1.7.13

💬 Join our Discord community to find answers to your issues or queries. Or just join and say hi.
   https://discord.gg/SN8Da2X 

🚀 RUN EXAMPLE TESTS 

To run all examples, run:
  npx nightwatch ./nightwatch/examples

To run a single example (ecosia.js), run:
  npx nightwatch ./nightwatch/examples/basic/ecosia.js
```

Notes
>Le fichier nightwatch.conf.js semble supplanter nightwatch.json.

>La commande `node_modules/.bin/nightwatch` ne fonctionne pas car Nightwatch tente de lire les fichiers de test d'exemple normalement installés dans `nightwatch\examples` (non installés).

>La commande `npx nightwatch ./nightwatch/hello_world_test.js` peut déclencher une erreur sur le driver Chrome potentiellement manquant. La commande d'installation préconisée (`npm install chromedriver --save-dev`) déclenche une erreur sur le `chrome > webdriver > server_path` du fichier `nightwatch.conf.js` qui est mal documentée. Le path vers node_module ne fonctionne pas. 

>Finalement, installation (sur Linux) de chromium-chromedriver (via `sudo apt install chromium-chromedriver`). Le path est alors `/usr/bin/chromedriver`. Cependant une partie de la configuration semble toujours problématique: les sections de nightwatch.conf.js manquantes (`page_objects_path`, `custom_commands_path`, `custom_assertions_path`) ont été supprimées à cet effet, le `src_folders` a été modifié également, en vain. Une nouvelle installation dans un dossier `nightwatch` vide a permis qu'il soit rempli des sous-dossiers manquants (seul Firefox a été retenu pour cette fois). Le `server_path` du driver Firefox a été positionné sur (Linux) `server_path: '/snap/bin/geckodriver'`. 

Dans cette nouvelle configuration (`nightwatch2.conf.js`), le test de l'exemple ecosia.js avec le port 4444 ouvert pour l'occasion (`sudo ufw allow 4444`) se lance avec la commande: `npx nightwatch ./nightwatch/examples/basic/ecosia.js --config nightwatch2.conf.js`. Le résultat est néanmoins un échec, qui semble venir du code de l'exemple même:

```
[Ecosia.org Demo] Test Suite
============================
ℹ Connected to localhost on port 4444 (3831ms).
  Using: firefox (147.0.3) on linux platform.

   TypeError: browser.navigateTo is not a function
   - writing an ES6 async test case? - keep in mind that commands return a Promise; 
   - writing unit tests? - make sure to specify "unit_tests_mode=true" in your config.
       at DescribeInstance.<anonymous> (/testez-vos-applications-front-end-avec-javascript/nightwatch/examples/basic/ecosia.js:2:29)
       at new Promise (<anonymous>)
_________________________________________________

TEST FAILURE: 1 error during execution; 0 tests failed, 0 passed (5.361s)

 ✖ basic/ecosia
   browser.navigateTo is not a function
TypeError: browser.navigateTo is not a function
    at DescribeInstance.<anonymous> (/testez-vos-applications-front-end-avec-javascript/nightwatch/examples/basic/ecosia.js:2:29)
    at new Promise (<anonymous>)

  TypeError: browser.navigateTo is not a function
   - writing an ES6 async test case? - keep in mind that commands return a Promise; 
   - writing unit tests? - make sure to specify "unit_tests_mode=true" in your config.
       at DescribeInstance.<anonymous> (/testez-vos-applications-front-end-avec-javascript/nightwatch/examples/basic/ecosia.js:2:29)
       at new Promise (<anonymous>)

   SKIPPED:
   - Demo test ecosia.org
```

Notes
>La fonction problématique `navigateTo()` fait partie de l'[API Nightwatch](https://nightwatchjs.org/api/navigateTo.html) depuis la version 2.0.0 - or la version installée ici est 1.7.13, héritée du repo OC (cf. package.json et `npx nightwatch -v`). En passant la version à ^2.0.0 dans package.json, le test Ecosia se lance, malgré 1 assertion en échec sur les 3... 
```
Testing if element <input[type=search]> is visible in 5000ms - expected "is visible" but got: "element could not be located"
```
Cela est dû à l'évolution de Ecosia: en remplaçant les input par des textarea, le test passe, sauf pour la recherche sur le mot-clé `nightwatch`, car Nightwatch.js n'est simplement pas dans les résultats renvoyés. En revanche, si la recherche porte sur `nightwatch.js`, tout fonctionne (enfin!):
```
  ✔ Element <body> was visible after 74 milliseconds.
  ✔ Testing if the page title contains 'Ecosia' (6ms)
  ✔ Testing if element <textarea[type=search]> is visible (40ms)
  ✔ Testing if element <button[type=submit]> is visible (23ms)
  ✔ Testing if element <.layout__content> contains text 'Nightwatch.js' (910ms)

  ✨ PASSED. 5 assertions. (2.439s)
  ```

Le test fourni par OC est passé après réécriture (à noter que Firefox s'ouvre en Anglais): `npx nightwatch ./tmp/hello_world_test.js --config nightwatch2.conf.js`

Résultat du test Nightwatch:
```
✔ Testing if element <button[type=submit]> is visible (21ms)
✔ Element <.results--main> was visible after 38 milliseconds.
✔ Testing if element <#r1-0> is visible (85ms)
✔ Testing if element <#r1-0 div.ikg2IXiCD14iVX7AdZo1> is visible (70ms)
✔ Testing if element <#r1-0 div.ikg2IXiCD14iVX7AdZo1> contains text '"Hello, World!" program - Wikipedia' (75ms)
✔ Testing if element <#firstHeading> is visible (105ms)
✔ Testing if element <#firstHeading> contains text '"Hello, World!" program' (40ms)

OK. 9 assertions passed. (6.894s)
```

Notes:
>Lorsqu'un test est arrêté au milieu et ne peut être relancé, il faut tuer le process `geckodriver`

>Vérifier les résultats des tests également dans le dossier `tests_output`.