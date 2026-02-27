# testez-vos-applications-front-end-avec-javascript
Code source de Façadia - le projet fil rouge du cours "Testez vos applications Front End avec Javascript"

## Jest Test DOM / Testing Library

Au-delà de Jest pour les tests unitaires, la bibliothèque Testing Library associée au Jest Test DOM sont très utiles pour les tests d'intégration. 

Pour utiliser le Jest Test DOM, le bloc suivant doit figurer en en-tête du fichier de test, cf. par exemple `js/samples/integration/sample1.test.js`:

```
/**
 * @jest-environment jsdom
 */
 ```

*1. Testing Library*

Testing Library fournit une bibliothèque de sélecteurs qui permettent de sélectionner facilement des noeuds au moment de la réalisation des tests.

*Exemple d'utilisation*

 L'import, par exemple de la méthode ("query") `getByTestId` s'effectue alors comme suit:

 ```
  import {
    getByTestId
} from '@testing-library/dom'
```

A supposer qu'un noeud `$wrapper` par exemple contienne le HTML suivant: `<h1 data-testid="hello">Hello, Thomas</h1>` alors `getByTestId` peut récupérer le noeud `data-testid` et son contenu ainsi: `getByTestId($wrapper, "hello").textContent)` - ce qui peut enfin être utilisé dans un test avec Jest:
```
expect(getByTestId($wrapper, "hello").textContent).toEqual("Hello, Thomas")
```

A noter qu'il existe aussi des "React Testing Library" et "Vue Testing Library" correspondant à ces frameworks respectifs.

*Exemples de queries*

La query `getByTestId` a un correspondant pour récupérer plusieurs noeuds: `getAllByTestId`. Voici quelques autres exemples de queries (avec leur pendant `getAll...`): 

- `getByRole`  permet de récupérer des nœuds via leur attribut rôle ; par exemple, le rôle   submit  pour  les boutons (cf. `getAllByRole`).

- `getByLabelText` est particulièrement utile pour les formulaires où on utilise les balises label avec les balises input (cf. `getAllByLabelText`).

- `getByAltText` est à utiliser pour les images qui ont des attributs alt. 

A noter, en plus des méthodes `getBy...`, qu'il existe des méthodes queryBy et findBy. Ces dernières ne traitent pas de la même façon les cas d’erreur, par exemple quand aucun noeud n’est trouvé.

Lien : [documentation des queries](https://testing-library.com/docs/queries/about).

Enfin, les `userEvent` permettent de simuler des actions utilisateur tels que des clics de souris (cf. exemples d'utilisation dans `js/utils/signInForm/index.test.js`).

*2. Jest Test DOM*

Jest DOM met à disposition de nouveaux matchers pour tester des éléments spécifiques sur le DOM.

Testing Library est intégrée avec Jest Test DOM, qui fournit des matchers de base de Jest, tels que:

- `toBeDisabled`  qui vérifie si un bouton a l’attribut `disabled`.

- `toBeRequired`  qui vérifie si un noeud a l’attribut `required`.

- `toHaveAttribute`  qui teste si un noeud a un attribut.

Lien : [documentation matchers](https://github.com/testing-library/jest-dom).

## Nightwatch

Module recommandé pour le test E2E. Suite à une configuration dysfonctionnelle avec OC, cf. NIGHTWATCH.md pour une installation selon le site officiel.