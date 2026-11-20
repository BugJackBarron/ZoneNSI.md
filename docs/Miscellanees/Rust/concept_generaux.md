# Concept généraux de programmation en Rust

On continue a explorer le book, ici le [chapitre 3](https://doc.rust-lang.org/stable/book/ch03-00-common-programming-concepts.html){target="_blank"}.

Bon, déjà la liste des [mots-clés](https://doc.rust-lang.org/stable/book/appendix-01-keywords.html){target='_blank'} de Rust est donnée, ça peut être utile...

## Variables et mutabilité

Par défaut, toutes les variables dans Rust sont **immutables**.

Un code comme le suivant ne compile pas :

```rust linenums="1"
fn main() {
    let x = 5;
    println!("The value of x is: {x}");
    x = 6;
    println!("The value of x is: {x}");
}
```

Une erreur `cannot assign twice to immutable variable` est signalée en ligne 4, donc l'impossibilité d'assigner une nouvelle valeur à la variable `x`.

En modifiant la ligne 2 par `#!rust let mut x = 5;`, l'erreur de compilation n'est plus présente et le code s'excéute correctement.

### Déclarer des constantes.

Les constantes sont ... constantes, donc par définition immutables. Elles sont décalrées graĉe au mot-clé `