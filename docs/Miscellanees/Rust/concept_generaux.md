# Concepts généraux de programmation en Rust

On continue à explorer le book, ici le [chapitre 3](https://doc.rust-lang.org/stable/book/ch03-00-common-programming-concepts.html){target="_blank"}.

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

Une erreur `cannot assign twice to immutable variable` est signalée en ligne 4 : il est impossible d'assigner une nouvelle valeur à la variable `x`.

En modifiant la ligne 2 par `#!rust let mut x = 5;`, l'erreur de compilation disparaît et le code s'exécute correctement.

### Déclarer des constantes

Les constantes sont... constantes, donc par définition immutables. Elles sont déclarées grâce au mot-clé `const`, et on ne peut pas les déclarer comme mutables. La différence principale est que leur **type doit être explicitement donné**. L'autre différence est qu'une constante ne peut pas être le résultat d'une valeur calculée lors de l'exécution (donc si je comprends bien, une constante ne peut être définie que par une valeur qui sera calculée lors de la compilation).

La convention d'écriture de Rust pour les constantes est *uppercase+underscore*.

### Masquage (shadowing) des variables

L'exemple donné est le suivant :

``` rust linenums="1"
fn main() {
    let x = 5;

    let x = x + 1;

    {
        let x = x * 2;
        println!("The value of x in the inner scope is: {x}");
    }

    println!("The value of x is: {x}");
}
```
Plusieurs choses sur `let` :

* en ligne 4, on crée une nouvelle variable en utilisant l'ancienne valeur 5 pour donner 6. La variable `x` ainsi redéfinie est toujours immutable ;
* dans le bloc défini par les accolades entre les lignes 6 et 9, on définit une **nouvelle** variable `x` dont la portée se limite à ce bloc. Sa valeur est 12 ;
* en ligne 11, on retrouve la variable `x` dont la portée est celle de `main`, qui vaut donc 6.

À noter que le type de `x` aurait pu être modifié, ce qui n'aurait pas été le cas avec une variable mutable :


!!! info 
    === "immutable"

        ```rust linenums="1"
        let spaces = "   ";
        let spaces = spaces.len();
        ```

        `spaces` est une chaîne de caractères en ligne 1, puis est redéfinie en entier en ligne 2.

    === "mutable"

        ```rust linenums="1"
        let mut spaces = "   ";
        spaces = spaces.len();
        ```
        Ici il y a une erreur de compilation : `expected '&str', found 'usize'`.

## Les types de données

Rust est un langage à **typage statique** : le compilateur doit connaître le type de toutes les variables lors de la compilation. Souvent, le compilateur peut inférer directement le type de la variable, mais parfois (voire souvent si j'ai bien compris), il est nécessaire de lui préciser exactement le type demandé, comme par exemple avec `parse` : veut-on un entier signé ou non, sur 8 bits, 16 bits, 32 bits, etc. ?

Il faut donc préciser explicitement le type demandé, comme dans `#!rust let guess: u32 = ...`, où l'annotation donne le type entier non signé sur 32 bits. 

### Les types scalaires

#### Les types entiers

On ne redéfinira pas ici ce qu'est un entier, mais celui-ci peut être **non signé** (entier naturel) ou **signé** (entier relatif, avec la méthode du complément à deux). La question est de savoir sur combien de bits chaque entier est codé. Pour un entier sur $n$ bits :

* si l'entier est non signé, il varie de $0$ à $2^n-1$ ;
* si l'entier est signé, il varie de $-2^{n-1}$ à $2^{n-1}-1$.

D'où le tableau suivant :

| Nombre de bits | Type non signé | Intervalle | Type signé | Intervalle |
|:---:|:---:|:---:|:---:|:---:|
| 8 | `u8` | $[0 ; 255]$ | `i8` | $[-128 ; 127]$ |
| 16 | `u16` | $[0 ; 65\,535]$ | `i16` | $[-32\,768 ; 32\,767]$ |
| 32 | `u32` | $[0 ; 4\,294\,967\,295]$ | `i32` | $[-2\,147\,483\,648 ; 2\,147\,483\,647]$ |
| 64 | `u64` | $[0 ; \approx 1{,}84 \times 10^{19}]$ | `i64` | $[\approx -9{,}22 \times 10^{18} ; \approx 9{,}22 \times 10^{18}]$ |
| 128 | `u128` | $[0 ; \approx 3{,}40 \times 10^{38}]$ | `i128` | $[\approx -1{,}70 \times 10^{38} ; \approx 1{,}70 \times 10^{38}]$ |
| 32 ou 64 (selon l'architecture) | `usize` | comme `u32` ou `u64` | `isize` | comme `i32` ou `i64` |

Quelques points sur l'écriture des entiers :

* le symbole `_` peut être utilisé comme séparateur : par exemple, au lieu de `2543`, on peut écrire `2_543`. Ce symbole peut aussi être utilisé en binaire ;
* un nombre peut être écrit dans différentes bases :
    * hexadécimal : `0xff` ;
    * octal : `0o77` ;
    * binaire : `0b1111_1111` ;
    * byte (`u8` seulement) : `b'A'`.

!!! danger "Integer overflow"
    Bon, plusieurs points sont relevés ici :

    * si la compilation se fait en mode `debug`, le programme *panique* (*panic*, un terme consacré de Rust que nous verrons plus tard a priori) lors d'un dépassement d'entier (*integer overflow*) ;
    * si la compilation s'est faite en mode release (option `--release`), le programme ne panique pas, mais un dépassement dans un sens ou dans l'autre est traité assez classiquement : sur un `u8`, 256 sera ramené à 0 et -1 sera ramené à 255.

    Le [book](https://doc.rust-lang.org/stable/book/ch03-02-data-types.html#integer-overflow){target="_blank"} donne des conseils pour gérer explicitement les *integer overflows*, mais pour l'instant je ne les comprends pas totalement, donc on verra ça plus tard.

#### Les flottants

Il en existe deux types, `f32` et `f64`, `f64` étant le type par défaut. Les deux types respectent la norme IEEE-754.

#### Opérations numériques

Ce n'est pas si simple que ça. Évidemment, une addition s'écrit avec `+`, une soustraction avec `-`, une multiplication avec `*`. Mais les opérations ne sont possibles qu'entre types identiques. Il est impossible de faire implicitement une opération entre un flottant et un entier. Même un code comme le suivant produira une erreur de compilation :

```rust 
let a : i32 = -5;
let b : u32 = 12 ;

let c = a + b;
```

avec ce message : `no implementation for 'i32 + u32'`.

À noter que la division est donc spécifique :

* pour des flottants, c'est la division décimale classique ;
* pour des entiers non signés, on obtient le quotient de la division euclidienne ;
* pour des entiers signés, on obtient la troncature entière du résultat : `-5 / 3` donne `-1`.

Il existe aussi une opération de reste avec l'opérateur `%` (attention, pour les entiers signés négatifs, on obtient un « reste » négatif : `-43 % 5` renvoie `-3`).

#### Les booléens

`true` et `false` avec le type `bool`, stockés sur un octet (*one byte* selon le book).

#### Le type `char`

On reprend l'exemple :

```rust linenums="1"
fn main() {
    let c = 'z';
    let z: char = 'ℤ'; // with explicit type annotation
    let heart_eyed_cat = '😻';
}
```
On utilise des **guillemets simples** (*single quotes*) pour définir une valeur de type `char`, alors que les chaînes de caractères utilisent des **guillemets doubles** (*double quotes*). Le type `char` est codé sur 4 octets et représente une valeur scalaire Unicode. Le book nous prévient que notre intuition humaine de ce qu'est un « caractère » ne correspond pas vraiment à la réalité de Rust et de l'Unicode. On en parlera plus tard a priori.

### Les types composés

#### Les tuples

Ils sont définis par une liste d'éléments entre parenthèses, séparés par des virgules. Les éléments peuvent être de types différents. Il est possible de *déstructurer* un tuple de la manière suivante :

```rust linenums="1"
fn main() {
    let tup: (i32, f64, u8) = (500, 6.4, 1);
    let (x, y, z) = tup;

    println!("The value of y is: {y}");
}
```

Il faut que la déstructuration se fasse avec le même nombre d'éléments, sinon il y a une erreur de compilation.

Il est possible d'accéder directement à un élément par son indice avec la notation suivante :

```rust 
let tup: (i32, f64, u8) = (500, 6.4, 1);
let z = tup.2;
println!("The value of z is: {z}");
```
On notera **qu'il n'est pas possible d'écrire `tup.2` dans les accolades de la chaîne de formatage** de `println!` : seuls des noms de variables y sont acceptés (on peut en revanche écrire `#!rust println!("{}", tup.2)`).

!!! info "*unit*"
    Le tuple sans valeur possède un nom spécial : **unit**. Sa valeur et son type s'écrivent tous les deux `()` et représentent une valeur vide ou un type de retour vide.

    **Les expressions renvoient implicitement la valeur unit si elles ne renvoient pas d'autre valeur**.

#### Les tableaux (*arrays*)

Ce type est utilisé pour une collection d'objets de **même type**. Contrairement à d'autres langages, un tableau est de taille fixe (il existe un type différent capable de grandir ou de rapetisser, le vecteur `Vec`, qui sera vu plus tard). Le tableau est donc particulièrement utile quand on sait que le nombre d'éléments ne changera pas (exemple des mois de l'année).

Il s'écrit avec des crochets, et les valeurs sont séparées par des virgules. Son type s'écrit `[type; nombre d'éléments]` :

```rust
let a: [i32; 5] = [1, 2, 3, 4, 5];
```

Il est possible d'initialiser un tableau avec la notation suivante (sans typage explicite) :

```rust
let a = [3; 5];
```

qui produira le tableau `#!rust [3, 3, 3, 3, 3]`.

Pour accéder à un élément, on utilise la notation classique entre crochets avec l'indice de l'élément :

```rust 
fn main() {
    let a = [1, 2, 3, 4, 5];

    let first = a[0];
    let second = a[1];
}
```

À noter qu'ici `a` est immutable, et qu'on ne peut donc pas changer la valeur d'un élément, alors que c'est possible avec le code suivant :

```rust
let mut a = [1, 2, 3, 4, 5];
a[2] = 10;
```


!!! warning "Accès à un indice non valide"

    On considère le code suivant :

    ```rust linenums="1"
    use std::io;

    fn main() {
        let a = [1, 2, 3, 4, 5];

        println!("Please enter an array index.");

        let mut index = String::new();

        io::stdin()
            .read_line(&mut index)
            .expect("Failed to read line");

        let index: usize = index
            .trim()
            .parse()
            .expect("Index entered was not a number");

        let element = a[index];

        println!("The value of the element at index {index} is: {element}");
    }
    ```

    Le programme compile sans erreur, et il s'exécute correctement pour tout indice valide. Cependant, pour une saisie comme 10 par exemple, le programme panique :

    ``` bash
    thread 'main' (19153) panicked at src/main.rs:19:19:
    index out of bounds: the len is 5 but the index is 10
    ```

    La vérification ne pouvant se faire à la compilation, Rust vérifie lors de l'exécution si l'indice fourni est bien inférieur à la longueur du tableau : il n'est donc a priori pas possible d'accéder à des espaces mémoire en dehors du tableau.

Un dernier point, qui reste pour l'instant encore un peu flou : un tableau est en général stocké dans la pile (*stack*) et pas dans le tas (*heap*). C'est possible parce que sa taille est fixée et connue dès la compilation.

## Instructions et expressions (*statements* et *expressions*)

Petit passage par un point qui semble central dans Rust, la différence entre une instruction (*statement*) et une expression :

* une instruction effectue des actions et **ne renvoie pas de valeur**, par exemple `#!rust let y = 6;` ;
* une expression s'évalue en une **valeur**, par exemple `#!rust y + 2`.

Il est donc impossible d'écrire `#!rust let x = (let y = 6);`, car il n'y a rien à associer à `x`.

Un bloc de code défini par des accolades **est une expression**.

Par exemple, le code suivant est valide :

```rust linenums="1"
let y = {
    let x = 1;
    x+2
};
```

**On remarquera l'absence de point-virgule à la fin de la ligne 3.**

La valeur associée à `y` sera donc ce qui est évalué dans les accolades, c'est-à-dire `3`.

!!! warning "Avec un `;`"

    Si on rajoute un point-virgule sur la dernière ligne :

    ```rust linenums="1"
    let y = {
        let x = 1;
        x+2;
    };
    ```

    le bloc d'accolades est toujours une expression, mais comme il ne renvoie pas explicitement de valeur, il renvoie *unit*, c'est-à-dire `()`.

    **En ajoutant un point-virgule à la fin d'une expression, on la transforme en instruction !**

## Fonctions

On a déjà vui la fonction `main`, qui est le point d'entrée de nombreux programmes.

Voici quelques points :

* le nom d'une fonction est en *snake_case* par convention ;
* une fonction est définie par lke mot clé `fn` ;
* sa portée dépend de l’endroit où elle est définie (mais c'est très classique)) ;
* le bloc de code de la fonction est défini dans une paire d'accolades ;

### Les paramètres

Les paramètres d'une fonction sont bien entendus définis dans les parenthèses. **Le typage des paramètres est obligatoire**. les différents paramètres sont séparés par des virgules.

```rust
fn main() {
    print_labeled_measurement(5, 'h');
}

fn print_labeled_measurement(value: i32, unit_label: char) {
    println!("The measurement is: {value}{unit_label}");
}
```

### les valeurs de retour

Il est possible de renvoyer le résultat d'une expression. Le type de la valeur de retour doit impérativement être déclaré, grâce au symbole `#!rust ->` :

```rust linenums="1"
fn double(x : u32) -> u32{
    2*x
}

fn main(){
    let x=12;
    let d = double(x);
    println!("Le double de {x} est {d}");
}
```

Si on place un point-virgule à la fin de la ligne 2 : `#!rust 2*x;`, cette ligne devient une instruction, et la fonction renvoie alors `unit`. le compilateur renverra une erreur :

```bash
1  | fn double(x : u32) -> u32{
   |    ------             ^^^ expected `u32`, found `()`
   |    |
   |    implicitly returns `()` as its body has no tail or `return` expression
2  |     2*x;
   |        - help: remove this semicolon to return this value
```

!!! info "`return` quand même"
    Jusque là je suis le book, mais j'avais cru voir des `return` type Python dans certains codes Rust.

    Il s’avère qu'il est possible d'utiliser le mot `return`dans le corps d'une fonction, ce qui provoquera une sortie de la fonction. 

    ```rust
    fn double(x : u32) -> u32{
        return 2*x;
    }
    ```
    On notera le point virgule à la fin de la ligne contenant le `return`.

### Commentaires

Ce n'est pas spécifique aux fonctions, mais comme il faut souvent commenter son code, un commentaire de ligne se déclenche par `//`. Rien d'autre à signaler.

## Structures de contrôle (*Control flow*)

### Branchements conditionnels

Assez classiquement, une structure conditionnelle s'écrit en Rust :

```rust
if condition {
    bloc si condition vraie
} else {
    bloc si condition fausse
}
```

Les règles suivantes s'appliquent :

* la condition doit s'exprimer sous la forme d'un booléen ;
* le bloc `else` est facultatif ;
* il est possible d'enchainer les blocs :
    ```rust
    fn main() {
        let number = 6;

        if number % 4 == 0 {
            println!("number is divisible by 4");
        } else if number % 3 == 0 {
            println!("number is divisible by 3");
        } else if number % 2 == 0 {
            println!("number is divisible by 2");
        } else {
            println!("number is not divisible by 4, 3, or 2");
        }
    }
    ```
    Cependant il séeait peutêtre préférable dans ce cas d'utiliser `match`.
* un bloc `if` est une *expression*, donc il est possible de l'utiliser avec le mot clé `let` :
    ```rust
    fn main() {
        let condition = true;
        let number = if condition { 5 } else { 6 };

        println!("The value of number is: {number}");
    }
    ```
    Mais attention, tout ce qui a été dit auparavant est toujours vrai, il faut être attentif au type de l'expression qui est renvoyé. Un code comme le suivant **ne compile pas** :
    ```rust 
    fn main() {
        let condition = true;

        let number = if condition { 5 } else { "six" };

        println!("The value of number is: {number}");
    }
    ```
    et le compilateur indique exactement leproblème :

    ``` bash
    $ cargo run
    Compiling branches v0.1.0 (file:///projects/branches)
    error[E0308]: `if` and `else` have incompatible types
    --> src/main.rs:4:44
    |
    4 |     let number = if condition { 5 } else { "six" };
    |                                 -          ^^^^^ expected integer, found `&str`
    |                                 |
    |                                 expected because of this

    For more information about this error, try `rustc --explain E0308`.
    error: could not compile `branches` (bin "branches") due to 1 previous error
    ```
### Répétitions

#### Boucle infinie `loop`

On utilise `loop`, qui répète sans cesse le bloc de code qui lui est accolé. On arrête la boucle grâce au mot-clé `break`. On peut aussi sauter le code restant pour reprendre une itération de la boucle avec le mot clé `continue` :

```rust linenums="1"
fn main(){
    let mut counter = 0;
    let x = loop{
        counter +=1 ;
        if counter < 10 {
            continue;
        }
        break counter;
    };
    println!("valeur finale : {x}");
}
```

Ici, on voit que `loop` est une expression, qui prend la valeur de `counter` on moment du `break`.

!!! info "boucle dans une boucle"
    En théorie,; break et continue s'appliquent à la boucle loop la plus interne. Mais il est possible de préciser de quelle boucle on veut sortir grâce à un **loop label**, c'est-à-dire un nom de boucle (qui doit commencer par un apostrophe simple) :

    ```rust 
    fn main() {
        let mut count = 0;
        'counting_up: loop {
            println!("count = {count}");
            let mut remaining = 10;

            loop {
                println!("remaining = {remaining}");
                if remaining == 9 {
                    break;
                }
                if count == 2 {
                    break 'counting_up;
                }
                remaining -= 1;
            }

            count += 1;
        }
        println!("End count = {count}");
    }
    ```

#### Boucle conditionnelle

La bonne vieille boucle `while`, rien à signaler de spécifique :

``` rust :
fn main() {
    let mut number = 3;

    while number != 0 {
        println!("{number}!");

        number -= 1;
    }

    println!("LIFTOFF!!!");
}
```

#### La boucle `for`

Un classique parcours par élément d'une collection :

```rust 
fn main() {
    let a = [10, 20, 30, 40, 50];

    for element in a {
        println!("the value is: {element}");
    }
}
```

Il est aussi possible de parcourir par indice un tableau :

```rust 
fn main() {
    let a= [00,10,20,30,40,50];
    for i in 0..a.len() {
        println!("{}!", a[i]);
    }
}
```
Il y a toute une partie dans le book qui parle de la robustesse de la boucle `for` dans un parcours par élément, qui évite entre autre de vérifier si l'indice est bien dans les limites du tableau. La question est : est-ce que pour un parcours par indice on a la même robustesse ? Mystère pour l'instant.

## Les exercices

Bon, ben maintenant on va mettre tout ça en pratique avec des exercices classiques

### Conversion de Fahrenheit à Celsius

??? info "Le code"
    ```rust linenums="1"
    use std::io;

    fn main() {
        let mut tf= String::new() ;
        io::stdin()
            .read_line(&mut tf)
            .expect("Failed to read line");
        let tf : f64 = tf.trim().parse().expect("Unable to convert");45
        let tc : f64 = (tf - 32.0)/1.8;
        println!("{tf} F° => {tc} C°");    
    }
    ```
!!! infos "Mes erreurs"

    * oubli de déclarer `tf` comme une string, je l'avais défini de base comme un `f64`. D'où le shadowing nécessaire.
    * Oubli du `.0` dans le calcul, puisque ce sont des flottants, et que la soustraction n'est pas définie entre flottant et entier.
    * le point d'exclamation, comme d'habitude...

### n-ieme nombre de la suite de Fibonacci

??? info "le code"
    ``` rust
    use std::io;

    fn main(){
        let mut n = String::new();
        io::stdin()
            .read_line(&mut n)
            .expect("Failed to read line");
        let n:u32 = n.trim().parse().expect("Please enter a number");
        let x = if n < 2 {
            1
        } else {
            let mut a : u32 = 1;
            let mut b : u32 = 1;
            for _i in 2..=n{
                let c = a+b;
                a = b;
                b = c;
            }
            b
        };
        println!("Le terme {n} de la suite de Fibonacci est {x}.")
    }
    ```

!!! infos "Mes erreurs"

    * oublier de passer un argument à `read_line` ;
    * mettre un `:` à la place d'un `=` ;
    * J'ai essayé de faire une affectation directe depuis l'expression `if`. Ca a bien fonctionné, mais j'ai encore oublié un `;`.

### Tri par sélection

??? info "Le code final"
    ```rust linenums="1"
    fn tri_selection_en_place(a: &mut [i32]) {
        for i in 0..a.len() {
            let mut i_mini = i;
            for j in (i + 1)..a.len() {
                if a[j] < a[i_mini] {
                    i_mini = j;
                }
            }
            a.swap(i, i_mini);
        }
    }


    fn tri_selection(a: &[i32]) -> Vec<i32> {
        let mut b = a.to_vec(); // copie indépendante, allouée sur le tas
        for i in 0..b.len() {
            let mut i_mini = i;
            for j in (i + 1)..b.len() {
                if b[j] < b[i_mini] {
                    i_mini = j;
                }
            }
            b.swap(i, i_mini);
        }
        b // on rend la copie triée (transfert de propriété)
    }




    fn main() {

        let a = [12, 7, 8, 15, -4, 0]; // plus besoin de `mut`
        let b = tri_selection(&a);
        println!("original : {:?}", a); // [12, 7, 8, 15, -4, 0]
        println!("trié     : {:?}", b); // [-4, 0, 7, 8, 12, 15]
        let mut a = [12,7,8,15,-4,0];
        tri_selection_en_place(&mut a);
        println!("{:?}",a);
        
    }
    ```

Bon, là clairement, j'ai rencontré des difficultés. Si mon code fonctionnait bien dès le départ, il ne fonctionnait que sur des tableaux de taille fixe, par exemple avec une signature telle que celle ci :

```rust
fn tri_selection(a : [i32;6]) ->[i32;6]
```

J'ai fouillé un peu sur le net, et très rapidement je suis tombé sur le principe de passer plutôt une référence :

```rust
fn tri_selection(&mut a : [i32;6]) ->[i32;6]
```

Et là c'est parti en vrille...

Donc Claude m'a aidé à corriger, pour obtenir soit un tri en place, soit un tri sur une copie. Mais les principes d'emprunts, de référence, de mutabilité, etC, restent encore obscurs... 

On va voir ça plus en détail.












