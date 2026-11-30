# Concept de propriété (*Ownership*)

La suite du book, le [chapitre 4](https://doc.rust-lang.org/stable/book/ch04-00-understanding-ownership.html){target="_blank"}.

Bon, là on s'avance en terre inconnue. C'est le concept le plus caractéristique de Rust, et le point central de sa gestion mémoire sécurisée, Rust n'utilisant pas de *garbage collector*.

## C'est quoi la propriété

Proudhon répondrait « C'est le vol ! ».

Tous les programmes doivent gérer la mémoire pendant leur exécution. Selon le langage, plusieurs méthodes sont utilisées :

* certains demandent une gestion explicite des allocations et libérations de la mémoire, comme le C (avec `malloc` et `free`) ;
* d'autres utilisent un *garbage collector* (ramasse-miettes) qui recherche régulièrement, pendant l'exécution, la mémoire qui n'est plus utilisée, comme Python.

Rust utilise une autre méthode : la mémoire est gérée au travers d'un système de propriété (*ownership*) et d'un certain nombre de règles, vérifiées à la compilation. Ces règles sont là pour garantir l'absence d'erreurs d'accès mémoire lors de l'exécution (en dehors des blocs `unsafe`), et un programme qui ne les respecte pas ne compilera tout simplement pas. Comme tout est vérifié à la compilation, ce système ne ralentit pas le programme à l'exécution.

### La pile (*stack*) et le tas (*heap*)

La **pile** (*stack*) et le **tas** (*heap*) sont deux parties différentes de la mémoire que le programme va utiliser lors de son exécution.

* La **pile** est une pile classique (*LIFO* : *Last In, First Out*, dernier entré, premier sorti). On peut **empiler** (*push*) des données sur la pile ou **dépiler** (*pop*) des données, mais uniquement en haut de la pile. La spécificité de la pile est que **les données stockées doivent impérativement avoir une taille connue et fixée lors de la compilation**. Les données dont la taille est inconnue à la compilation, ou peut varier, seront stockées dans le **tas**.
* Le **tas** est une partie moins organisée de la mémoire. Lorsqu'on demande à stocker une donnée d'une certaine taille sur le tas, l'*allocateur de mémoire* (*memory allocator*) cherche un espace suffisant dans la mémoire, le marque comme utilisé et renvoie un **pointeur** vers cet espace (c'est-à-dire son adresse). Ce processus s'appelle en anglais *allocating on the heap*, souvent résumé en *allocating* (on considère qu'empiler des données sur la pile **n'est pas** une allocation). Le pointeur ayant une taille fixée et connue, il peut être stocké sur la pile. Quand on veut accéder aux données, il faut alors *suivre le pointeur* jusqu'à leur emplacement réel.

Une des différences principales entre ces deux structures est la vitesse :

* il est plus rapide d'empiler sur la pile que d'allouer sur le tas, car l'allocateur n'a pas à chercher de place : le nouvel emplacement est toujours le haut de la pile ;
* l'accès aux données du tas est lui aussi plus lent que l'accès aux données de la pile, puisqu'il faut suivre un pointeur.

Les pages Wikipédia sur la [pile](https://fr.wikipedia.org/wiki/Pile_d'ex%C3%A9cution){target="_blank"} et le [tas](https://fr.wikipedia.org/wiki/Tas_%28allocation_dynamique%29){target="_blank"} permettent d'y voir un peu plus clair, surtout pour ce qui est des appels de fonctions et de l'adresse de retour.

### Règles de la propriété

!!! important "Les règles"

    * Chaque valeur possède un propriétaire.
    * À un instant donné, une valeur ne peut avoir qu'un seul propriétaire.
    * Quand le propriétaire passe hors de portée (*goes out of scope*), la valeur est éliminée.

### Portée des variables

Au vu de la dernière règle, il faut peut-être préciser un peu plus la portée des variables.

Prenons l'exemple suivant :

```rust linenums="1"
    {                      // s is not valid here, since it's not yet declared
        let s = "hello";   // s is valid from this point forward

        // do stuff with s
    }                      // this scope is now over, and s is no longer valid
```
Si j'ai bien compris, `s`correspond à une chaine de caractère *hard-codée* (ce qui pour moi la rend poussable sur la pile). Avant sa déclaration, `s`n'est pas valide, et comme `s`est définie dans un bloc d'accolades, dès qu'on sort du bloc, `s`n'est plus valide (hors de portée). Ça ressemble beaucoup à des choses vues dans d'autres langages.

Pour la partie technique, j'avais cru comprendre que le type de `s` était `str` (ça aurait été si simple...) Mais non !

`s` est de type `&str`, donc une **référence vers une chaine de caractère**.

Voilà quelques précisions fournies pas Claude : 

!!! warning "`str` et `&str`"
    `str` désigne les données de la chaîne elles-mêmes. `&str` est une référence vers ces données. En pratique, on manipule presque toujours `&str`.

    #### `str`

    * C'est une suite d'octets en UTF-8 quelque part en mémoire.
    * Sa **taille n'est pas connue à la compilation** : `"hi"` et `"bonjour"` sont tous les deux des `str`, mais de longueurs différentes. On dit que c'est un type *non dimensionné* (*dynamically sized type*, DST).
    * Conséquence : **on ne peut pas mettre un `str` directement dans une variable**. Une variable doit avoir une taille fixe, donc ceci ne compile pas :
    ```rust
    let s: str = *"hello"; // erreur : taille inconnue à la compilation
    ```
    #### `&str`

    * C'est une **référence** vers un `str`, qu'on appelle aussi *tranche de chaîne* (*string slice*).
    * Concrètement, c'est un « pointeur large » (*fat pointer*) qui contient deux valeurs : **l'adresse** du début des données et **leur longueur**. Cela fait 16 octets sur une machine 64 bits.
    * Sa taille est fixe et connue, donc elle peut être stockée sur la pile.
    ```rust
    let s: &str = "hello"; // OK
    ```

    #### Où sont les données pointées par un `&str` ?

    N'importe où, et c'est ce qui rend `&str` pratique :

    * **dans le binaire**, pour un littéral de chaîne comme `"hello"` (son type exact est `&'static str`) ;
    * **sur le tas**, quand on prend une tranche d'un `String` : `let t: &str = &ma_string[0..3];` ;
    * **sur la pile**, plus rarement, par exemple dans un tableau d'octets converti en chaîne.

    #### Comparaison avec `[T]` et `&[T]`

    C'est exactement la même logique que pour les tableaux. `[i32]` est une suite d'entiers de taille inconnue, et `&[i32]` est une référence vers cette suite (adresse + longueur). `str` est en fait un `[u8]` dont le contenu est garanti valide en UTF-8.

    #### Et `String` ?

    C'est le troisième élément du trio, que la partie suivante va présenter :

    | Type     | Propriétaire des données ? | Modifiable ? | Où sont les données ? |
    |----------|----------------------------|--------------|-----------------------|
    | `str`    | (pas utilisable seul)      | —            | n'importe où          |
    | `&str`   | non, il les emprunte       | non          | n'importe où          |
    | `String` | oui                        | oui          | toujours sur le tas   |

    On peut voir `String` comme « un `str` qu'on possède, stocké sur le tas ». Le `&str` sert à le lire sans en prendre la propriété. C'est d'ailleurs pour ça que les fonctions prennent souvent un `&str` en paramètre : elles acceptent alors aussi bien un littéral qu'une tranche de `String`.

??? danger "Variables en Python et en Rust"
    Et là je me rends compte que ma notion de variable n'est pas correcte. Pour moi, en Python, variable = nom + donnée. En réalité tout objet en Python est crée sur le tas, donc c'est plutôt nom + pointeur.

    En Rust : variable = nom + emplacement de taille fixe
    C'est le même modèle qu'en C. La variable est une case mémoire, et la valeur se trouve dedans :

    * `#!rust let x: i32 = 5;` : la case fait 4 octets et contient directement 5.
    * `#!rust let s: &str = "hello";` : la case fait 16 octets et contient (adresse, longueur).
    * `#!rust let s = String::from("hello");` : la case fait 24 octets et contient (pointeur, longueur, capacité). Les caractères eux-mêmes sont sur le tas

    Le même code qu'en Python donne en Rust :

    ``` rust
    let s1 = String::from("hello");
    let s2 = s1;   // copie des 24 octets (pointeur, longueur, capacité)
    println!("{s1}"); // erreur de compilation !
    ```

    Après `#!rust let s2 = s1`, deux cases sur la pile pointent vers le même tampon sur le tas. Si les deux le libéraient à la sortie de portée, il serait libéré deux fois (*double free*). Rust règle le problème avec sa règle « un seul propriétaire » : `s1` est déplacée (*move*) dans `s2` et devient inutilisable.

    Python accepte que plusieurs étiquettes désignent le même objet, parce que le garbage collector gère la libération. Rust interdit qu'il y ait plusieurs propriétaires, parce que c'est le propriétaire qui libère.

### Un exemple : les littéraux de chaines de caractères

Un **« littéral de chaîne de caractères »** (ou  **« littéral de chaîne »**, ou aussi **« une chaîne littérale »**) correspond à une chaine de caractère qui est *hard-codée* directement dans le binaire, car immutable. Évidemment, ce n'est pas le plus pratique dès qu'il s'agit d'interagir avec l'utilisateur.ice.

On utilise plutôt le type `String`, qui va gérer des chaines de caractères sur le tas, et donc possiblement de taille non connue lors de la compilation.

Par exemple :

```rust linenums="1"
let mut s = String::from("hello");
s.push_str(", world!"); // push_str() appends a literal to a String
println!("{s}"); // this will print `hello, world!`
```

* en ligne 1, on crée un objet de type `String` mutable, depuis la chaine littérale `"hello"` (grâce à la méthode `from` ) ;
* en ligne 2, la chaine `s`étant mutable, on lui ajoute au bout la chaine littérale `", world!"` (mais pourquoi n'utilise-t-on pas la même syntaxe pour les méthodes ???)



