# Objets, variables et affectation

*Ce cours est accompagné de **notebooks Capytale** disponibles aux personnes disposant d'un compte (par Toutatice dans l'académie de Rennes).*

## Utilisation de Thonny

Le logiciel qui sera utilisé majoritairement en classe de première comme en classe de terminale sera [Thonny](https://thonny.org/){target="_blank"}. Ce logiciel, libre et gratuit, est idéal pour apprendre et visualiser le comportement d'un programme Python.

Voici une description sommaire de l'interface de Thonny :

![Thonny](captureThonny1.png)

## Types de base 

### Objets et types de base

Le principe d'un programme est de manipuler des **données** avec des {==**instructions**==} afin de produire de nouvelles données.

En Python, des données sont appelées des **==objets==**, et tout ce qui est manipulable est un objet. On manipule des objets en écrivant des {==**expressions**==}, qui sont {==**évaluées**==} par l'interpréteur Python (c'est-à-dire transformées en quelque chose de compréhensible par l'ordinateur) :

!!! question "Tester les objets"
	
	=== "Test1"
		
		Tapez l'expression suivante dans le shell de Thonny (aussi appelé **Terminal**), puis appuyez sur la touche ++return++ :
		
		```` python
		5 / 3
		````
	=== "Test2"	
	
		Tapez l'expression suivante dans le shell de Thonny (aussi appelé **Terminal**), puis appuyez sur la touche ++return++ :
		
		```` python
		"abra"+"cadabra"
		````
	
	=== "Test3"
	
		Tapez l'expression suivante dans le shell de Thonny (aussi appelé **Terminal**), puis appuyez sur la touche ++return++ :
		
		```` python
		5<9
		````
	
	=== "Test4"
	
		Tapez l'expression suivante dans le shell de Thonny (aussi appelé **Terminal**), puis appuyez sur la touche ++return++ :
		
		```` python
		4.5 + "3.2"
		````
		
	=== "Une astuce"
	
		Dans un terminal, la seule ligne active est celle du **prompt**, c'est-à-dire la dernière marquée par les chevrons `>>>`. *On ne peut pas ré-exécuter une ligne déjà tapée*. Cependant, il est possible de récupérer une telle ligne, grâce à l'**historique de commande** obtenu en utilisant les flèches de direction ++arrow-up++ et ++arrow-down++
		
	

Par exemple, copiez le code suivant dans la zone de script de Thonny, puis appuyez sur la flèche verte pour exécuter ce script :

``` python
7+5
4.2+4.6
453*12
12-5
```




Lorsqu'on **exécute** ce code, des objets différents sont créés, présents dans ce qu'on appelle l'==**espace des objets**==. 

Cependant l'exécution du *script* ne renvoie aucune donnée (aucun *objet*). En effet, un mécanisme existant dans presque tous les langages de programmation, appelé **garbage collector** (soit *collecteur d'ordure*), nettoie automatiquement tout objet non utilisé. La mémoire de l'ordinateur étant limitée physiquement, il est nécessaire de nettoyer très régulièrement (plusieurs centaines de fois par seconde), afin de garantir le bon fonctionnement de la machine. Le *garbage collector* a donc supprimé tous les objets, y compris les objets `12`, `8.8`, `5436` et `7` obtenus par les **évaluations des quatre expressions données**.

Regardons plus précisément les objets, en demandant à Python grâce à la fonction **native** (*built-in* en anglais) `type()` la nature des objets créés.

!!! question "Les types d'objets"
	
	Dans la console de Thonny, copiez et testez une par une les expressions suivantes :
	
	=== "Test 1"
		```` python
		type("Abracadabra")
		````
	=== "Test 2"
		```` python
		type(True)
		````
	=== "Test 3"
		```` python
		type(5)
		````
	=== "Test 4"
		```` python
			type(4.5)
		````
	
	

??? warning "Une erreur ?"
	Si vous avez fait un copié-collé du **Test 4** précédent, vous avez obtenu une erreur telle que celle ci-dessous :
	
	```` python
	>>>     type(4.5)
  
	File "<console>", line 1
		type(4.5)
		^
	IndentationError: unexpected indent
	````
	Il s'agit d'une ==**erreur d'indentation**==, ce qui signifie que le code `type(4.5)` est décalé par rapport au départ de ligne. Ici, il y a 4 espaces devant, ce qui est obtenu en général en appuyant sur la touche ++tab++ dans les consoles Python ainsi que dans les principaux éditeurs.
	
	
!!! abstract "Types de bases et objets spécifiques"
	Les types basiques de Python sont donc les suivants :

	* le type `int` : qui permet de manipuler des {==**nombres entiers**==} relatifs, de $-2.10^{9}$ à $+2.10^9$ (mais la plage pouvant être étendue, en pratique on ne s'intéresse pas en python aux limites des entiers) ;
	* le type `float` : qui permet de manipuler des nombres décimaux à $64$ bits (s'écrivant avec 64 chiffres binaires) entre environ $-1,8.10^{308}$ et $+1,8.10^{308}$ (avec quelques subtilités, que nous verrons dans le chapitre correspondant au codage des {==**nombres flottants**==});
	* le type `str` : qui permet de manipuler des {==**chaines de caractères**==} ;
	* le type `bool` : qui permet de manipuler des valeurs {==**booléennes**==}, c'est-à-dire vraies ou fausses, utilisées par défaut dans les instructions nécessitant une condition (`if` ou `while` par exemple).

	Chacun de ces types possède des opérations qui lui sont propres. Elles sont nombreuses, et largement documentées dans la doc Python 3 officielle, en suivant le lien ci-contre : [Doc Python 3 en français](https://docs.python.org/fr/3/).

!!! warning "Objets spéciaux"
	Il existe aussi des *constantes* spécifiques, c'est-à-dire des objets spéciaux comme, par exemple `None`, qui est un objet de type `NoneType`, signifiant une absence de valeur.

!!! danger "À retenir"
	La fonction native `type` permet de connaitre le type d'un objet qui lui est passé en *argument*. Par exemple

	``` python
	>>> type(5)
	<class 'int'> # L'objet 5 est de type int, c'est-à-dire entier
	>>> type("truc")
	<class 'str'> # L'objet "truc" est de type str, donc une chaine de caractère.
	```

### Nommage des objets et affectations

Bien entendu, de manière quasi obligatoire, il est nécessaire de conserver des objets et d'éviter que ceux-ci disparaissent avec le **garbage collector**.

!!! danger "Important"
	Pour cela, on va associer à chaque objet un **nom** dans l'**espace de nom**, en effectuant une {==**affectation**==} grâce au signe `=`.
	
	Par exemple `inconnu = "Toto"`. Ici le nom de variable `inconnu` est associé à l'objet de type chaine de caractères `"Toto"`. 

Une fois un objet associé à un nom, il n'est plus ramassé automatiquement par le *garbage collector*, et peut être rappelé plus tard dans le code en utilisant son nom.

!!! example "Exemple"

	1. Copiez le code suivant dans un nouveau script de Thonny, puis exécutez-le.

		``` python
		mon_entier = 5
		le_vrai_hero = "Dark"
		est_actif = True
		est_efficace = False
		mon_flottant = 3.2
		c_est_lui = "Vador"
		```
	
	2. Testez ensuite chacune des expressions ci-dessous dans le shell de Thonny. Pour chacune d'entre elles, donnez le résultat de l'exécution affiché dans le shell, et expliquez avec vos mots ce qui s'est passé.

		=== "1"
					
			```python
			mon_entier**2
			```
		=== "2"
					
			```python
			le_vrai_hero+c_est_lui
			```
		=== "3"
					
			```python
			not(est_actif)
			```
		=== "4"
					
			```python
			est_actif and est_efficace
			```
		=== "5"
					
			```python
			est_actif or est_efficace
			```		
		=== "6"
					
			```python
			type(mon_flottant*mon_entier)
			```
		=== "7"

			```python
			mon_entier == mon_flottant
			```			
		=== "8"			

			```python
			le_vrai_hero*10
			```

!!! question "Comprendre l'affectation"
	
	=== "Énoncé"
		On considère le code suivant :
		```` python
		a = 5
		b = 4.2
		c = a+b
		a*c
		a = a*3
		b = 42
		````
		
		Compléter le tableau d'état des variables suivant en exécutant le programme à la main, puis vérifier dans la console :

		$$
		\begin{array}{|c|c|c|}
		\hline
		a & b & c\\\hline
		\phantom{BBB} & \phantom{BBB} & \phantom{BBB}\\\hline
		\phantom{BBB} & \phantom{BBB} & \phantom{BBB}\\\hline
		\phantom{BBB} & \phantom{BBB} & \phantom{BBB}\\\hline
		\phantom{BBB} & \phantom{BBB} & \phantom{BBB}\\\hline
		\end{array}
		$$
		
	=== "Solution"
	
		 ![type:video](https://podeduc.apps.education.fr/media/videos/4653d8a4c8f3facf92b5af74e0658ec033c629342b8191d3a039263ad71ba8af/157831/360p.mp4).




!!! warning "Règles de nommage des variables"

	Le nom donné à l'objet peut être n'importe lequel, en respectant les règles **impératives** suivantes :

	* Un nom de variable est une séquence de lettres, de chiffres, ==**qui ne doit pas commencer par un chiffre**==.
	* La **casse est significative** (les caractères majuscules et minuscules sont distingués). Donc `Joseph`, `joseph`, et `JOSEPH` sont des variables différentes.
	* Les ==**« mots réservés »**== du langage sont déjà pris (ex : `if`, `for`, `while`, `def`...) : les utiliser comme nom de variable provoque une erreur. Il faut également éviter les noms des fonctions natives (ex : `type()`, `float`, `str`...,  voir [ici](https://docs.python.org/fr/3/library/functions.html){:target="_blank"} ) : si vous nommez une variable comme une de ces fonctions, vous ne pourrez plus utiliser la fonctionnalité correspondante. 
  
??? info "Pour les cracks"
	Il faut également noter que les variables dont le nom commence par le caractère `_` ont une signification particulière :
	
	* les noms commençant par un `_` ne sont pas exportés lorsqu'ils se trouvent dans un module ;
	* les noms commençant par deux `_` et finissant par deux `_` sont réservés par le langage lui-même, notamment pour la programmation orientée objet.

	Ces deux points ci-dessus sont juste des indications pour l'instant, ils seront vus dans le futur, en particulier en terminale.


!!! info "Conventions de nommage et PEP8"
	Il existe quelques règles de "bien nommage" des variables, définies dans ce qu'on appelle la [PEP8](https://nguyen.univ-tln.fr/share/Python/pep8.pdf){:target="_blank"}, c'est-à-dire une description des bonnes pratiques d'écriture en Python. La PEP8 donne les conventions principales, qui permettent de lire plus facilement le code fourni par un·e autre codeur·euse. Les principales recommandations sont :

	* Ne jamais utiliser les caractères "l" (L minuscule), "O" (o majuscule), ou "I" (i majuscule) seuls comme nom de variables. Dans certaines polices, ces caractères sont impossibles à distinguer des numériques un et zéro. Lorsque vous êtes tenté·e d’utiliser "l", utilisez "L" à la place.
	* Il est recommandé d'écrire les noms de variables en minuscule. Si le nom de variable doit contenir plusieurs mots, on conseille d'écrire en **snake_case**, c'est-à-dire en séparant les mots par le caractère `_`. Exemple : `marge_brut`.
	* Il convient aussi d'éviter autant que possible l'énumération de variables (`toto1`, `toto2`, `toto3`, ...), cela rend le programme parfaitement incompréhensible et sujet à des erreurs.
	* De manière générale, il convient de suivre aussi strictement que possible les règles édictées par la **Python Software Foundation** à travers les normes PEP.



### Exercices d'affectation

Les exercices sont disponibles sur le notebook Capytale [22ab-3807776](https://capytale2.ac-paris.fr/web/c/22ab-3807776){target="_blank"}.

## Opérations sur les objets

### Types numériques et opérations

Pour les types numériques, `int` et `float` (et pour le type `complex`, mais qui n'est pas vu en maths avant la terminale), on trouve toutes les opérations classiques. 

#### Addition entière

```python
>>> 5 + 2 #Addition entière
7
```

#### Addition flottante

```python
>>> 5.6 + 3.4 # Addition flottante ( Quel est le type du résultat ?)
9.0
```

#### Addition mixte

```python
>>> 5 + 3.4 # Addition entre un entier et un flottant ( Quel est le type du résultat ?)
8.4
```

!!! warning "Attention avec les flottants"

	Testez dans une console Python (par exemple celle de Thonny) l'instruction suivante : `0.1 + 0.2`. Quel est le problème ?

#### Soustractions

```python
>>> 3.2-4 #Soustraction ( À tester de la même manière)
-0.7999999999999998
```

#### Multiplication

```python
>>> 4*8.5 #Multiplication ( idem)
34.0
```

#### Division flottante

```python
>>> 1/3 #Division
0.3333333333333333
```

Attention ! Au résultat ci-dessous, le type obtenu est `float`, même si le dividende et le diviseur sont entiers et que le résultat &laquo; tombe juste &raquo;, comme dans l'exemple ci-dessous

``` python
>>> 6/2
3.0
```

#### Division Euclidienne

``` python
>>> 72//5 #Quotient de la division euclidienne
14
```

Ici par contre le résultat est bien de type `int` (à tester aussi...)

#### Reste de la Division Euclidienne

``` python
>>> 72%5 #reste de la division euclidienne ( aussi appelé modulo).
2
```

C'est un point important en informatique, nous avons souvent besoin du reste, aussi appelé ==**modulo**==. Par exemple pour savoir si un nombre entier est pair, on utilise l'opération **modulo**. En effet, vous avez vu en seconde qu'un nombre :

* pair s'écrivait $2k$, avec $k \in \mathbb{N}$, donc le reste de la division euclidienne d'un nombre pair par $2$ est $0$.
* impair s'écrivait $2k+1$, avec $k \in \mathbb{N}$, donc le reste de la division euclidienne d'un nombre impair par $2$ est $1$.

Il suffit donc d'écrire une *expression* booléenne contenant une opération **modulo 2** et demander si elle est égale à $0$. Si l'expression renvoie `True`, le nombre est pair, sinon le nombre est impair.
    
``` python
>>> 23%2 == 0 
False
>>> 42%2 == 0
True
```

#### Puissances

``` python
>>> 10**7 #Puissance
10000000
```


!!! warning "Opérations avec les noms des objets"

	Toutes les opérations faites avec les objets ci-dessus peuvent être effectuées directement sur les noms s'ils existent :
	
	```` python
	>>> a = 5
	>>> b = 2
	>>> a + b
	7
	>>> a%b
	1
	````
	
Vous pouvez tester ces éléments dans le shell de Thonny.

### Exercices sur les types numériques

Les exercices sont disponibles sur le notebook Capytale [1138-3808462](https://capytale2.ac-paris.fr/web/c/1138-3808462){target="_blank"}.

### Types `str` (chaines de caractères) et opérations

#### Déclarations

Une chaine de caractère doit être déclarée :

* soit entre une paire de guillemets simples (*simple quote*) : `'Toto'` ;
* soit entre une paire de guillemets doubles (*double quote*) : `"Toto"`.

L'utilisation de l'un ou de l'autre n'a pas d'importance, mais on peut rapidement se tromper selon le contenu de la chaine :

!!! question "Tester les chaines de caractères"

	Tester les affectations suivantes dans le terminal de Thonny, et expliquez les éventuels problèmes :
	
	=== "1"
	
		```` python
		texte = "Hello World !"
		````
	=== "2"
	
		```` python
		texte = 'Hello World !'
		````
	=== "3"
	
		```` python
		texte = "Salut l'ami !"
		````
	=== "4"
	
		```` python
		texte = 'Salut l'ami !'
		````
	=== "5"
	
		```` python
		texte = 'Alors là je dis : "Non !"'
		````
	
	=== "6"
	
		```` python
		texte = "Alors là je dis : "Non !""
		````
	

Normalement, une chaine de caractères, quelle que soit sa longueur, n'est considérée être que sur une seule et unique ligne. Il est cependant possible d'avoir des chaines de caractères multi-lignes, à condition de les déclarer entre **trois paires** de guillemets identiques :

```` python
>>> zen = """
Préfère :
      la beauté à la laideur,
      l'explicite à l'implicite,
      le simple au complexe
      et le complexe au compliqué,
      le déroulé à l'imbriqué,
      l'aéré au compact.
Prends en compte la lisibilité.
Les cas particuliers ne le sont jamais assez pour violer les règles.
Mais, à la pureté, privilégie l'aspect pratique.
Ne passe pas les erreurs sous silence,
... ou bâillonne-les explicitement.
Face à l'ambiguïté, à deviner ne te laisse pas aller.
Sache qu'il ne devrait [y] avoir qu'une et une seule façon de procéder,
même si, de prime abord, elle n'est pas évidente, à moins d'être Néerlandais.
Mieux vaut maintenant que jamais.
Cependant jamais est souvent mieux qu'immédiatement.
Si l'implémentation s'explique difficilement, c'est une mauvaise idée.
Si l'implémentation s'explique aisément, c'est peut-être une bonne idée.
Les espaces de nommage ! Sacrée bonne idée ! Faisons plus de trucs comme ça. 
"""
````

#### Indice d'un caractère

Chaque caractère d'une chaine est repéré par son {==**indice**==}, c'est-à-dire par un {==**numéro donnant sa position**==}. Attention toutefois, en informatique, {==les indices commencent à `0`==} (dans quasiment tous les langages) !

Ainsi :

![image stanford](https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1204/handouts/python-str-index.png){: style="width:30%; margin:auto;display:block;background-color: #d2dce0;" title="D'après https://web.stanford.edu/class/archive/cs/cs106a/cs106a.1204/handouts/python-str-index.png"}
    
Dans la chaine précédente, ``"P"`` a pour indice 0, ``"y"`` a pour indice `1` et ``"n"`` a pour indice `5`.



#### Accès à un caractère par son indice



!!! tip "Les crochets"

	Vous utiliserez beaucoup les crochets en Python, pour les obtenir sur un clavier AZERTY :
	
	* `[` s'obtient par ++alt-graph+open-bracket++ ;
	* `]` s'obtient par ++alt-graph+close-bracket++ ;

On utilise l'indice entre crochets, juste après la chaine de caractère.


```` python
>>> "Python"[3]
'h'
````

Si la chaine est associée à un nom :

```` python
>>> texte = "DarkVador"
>>> texte[4]
'V'
````
!!! danger "Lire les erreurs"
	Regardez le code suivant, et l'erreur associée

	```python
	>>> "Abcdefg"[10]
	Traceback (most recent call last):
		File "<input>", line 1, in <module>
	IndexError: string index out of range
	```
	Ici, on cherche quel est le caractère d'indice 10 dans la chaine `"Abcdefg"`. Or le dernier caractère a pour indice 6.

	Ainsi, une erreur de type `IndexError` signifie que vous cherchez à accéder à un indice qui n'existe pas.

Cependant, il est aussi possible de parcourir une chaine à l'envers :

```` python
>>> "Python"[-1]
'n'
>>> "Python"[-3]
'h'
````

#### Longueur d'une chaine

La longueur de la chaine ``"Python"``, c'est-à-dire **le nombre de caractères qui la composent**,  est 6. On peut accéder à cette longueur grâce à la fonction **native** ``len()``.

```` python
>>> len("Python")
6
````

La longueur d'une chaine vide est 0 :

```` python
>>> len("")
0
````





#### Concaténation

La ==**concaténation**== est l'opération consistant à accoler deux chaines de caractères :

```python
>>> "Toto"+"Tata" 
'TotoTata'
```

On peut aussi concaténer une chaine avec elle-même à plusieurs reprises :

```python
>>> "Toto"*5
'TotoTotoTotoTotoToto'
```


### Méthodes des chaines de caractères


Le type `str` possède lui aussi ses propres fonctionnalités (ou ==**méthodes**==) qui permettent de transformer ou modifier une chaine de caractères. Parmi celles-ci, en voici quelques-unes utiles :

#### Substitution d'une sous-chaine par une autre

```python
>>> "abracadabra".replace("bra","BRUHHH") 
'aBRUHHHcadaBRUHHH'
```

On utilise ici la ==**méthode**== `replace` sur la chaine de caractères `"abracadabra"`, et on va récupérer la nouvelle chaine `'aBRUHHHcadaBRUHHH'`

!!! question "Modifications en place ou non ?"

	Exécutez les lignes suivantes une par une dans le terminal de Thonny :
	
	```` python
	>>> texte = 'abracadabra'
	>>> texte.replace('a', 'U')
	>>> texte
	````
	
	**Le contenu de la variable `texte` n'a pas été remplacé**. En effet, un **nouvel objet de type `str`** (`"UbrUcUdUbrU"`) a bien été créé, mais il a été immédiatement ramassé par le *garbage collector*, et a donc disparu. Il n'y a aucune modification de l'objet original qui est conservé (la modification **n'est pas en place**). Si on veut conserver :
	
	* la chaine originale et la chaine modifiée, il faut donner un nouveau nom et affecter de la manière suivante :
	
		``` python 
		texte =  'abracadabra'
		nouveau_texte = texte.replace('a', 'U')
		```
		
	* uniquement la chaine modifiée, il suffit de {==**réaffecter**==} la modification au nom `texte` :
	
		``` python
		texte =  'abracadabra'
		texte = texte.replace('a', 'U')
		```
		Dans ce cas, la chaine originale a été ramassée par le garbage collector, puisqu'elle n'était plus attachée à un nom.


    
#### Changement de casse

Il existe les méthodes `.lower()`, `.upper()` et `.capitalize()` qui mettent respectivement la chaine originale en minuscule, en majuscule, et la première lettre en majuscule puis le reste en minuscule.

```python
>>> "Toto".lower() #mise en minuscule, appel encore une fois à une méthode de classe.
'toto'
>>> "Toto".upper() #mise en majuscule, idem
'TOTO'
>>> "une phrase SANS QUEUE ni tÊte.".capitalize()
#Met en majuscule le premier caractère de la chaine, et en minuscule les autres, idem
'Une phrase sans queue ni tête.'
```

#### Suppression des espaces inutiles avant et après une chaine

Supprime les espaces inutiles devant et après une chaine de caractères

```python
>>> "              Des Blancs            ".strip()

'Des Blancs'
```

#### Séparation d'une chaine selon un motif donné

Sépare une chaine de caractères en fonction d'une chaine passée en argument, et renvoie un objet de type `list` contenant les sous-chaines extraites. Les objets de type `list` sont vus juste ci-dessous.

```python
>>> "Une phrase est faite avec des mots".split("est")
['Une phrase ', ' faite avec des mots']
>>> "12:34:45:78".split(":")
['12', '34', '45', '78']
```



### Les objets de type séquence

Il existe dans Python de nombreux autres types d'objets, et plus particulièrement les types `list` et `tuple`, que nous étudierons en détail plus tard dans l'année. Ces objets permettent de regrouper en une seule séquence ordonnée différents objets, et peuvent être alors utilisés simplement avec les possibilités suivantes (non exhaustives) :

#### Construction d'une liste ou d'un tuple

Une liste se crée à l'aide des crochets `[` et `]`, avec deux possibilités :

* soit une liste vide :
	````python
	>>> ma_liste = []

	````
* soit une liste contenant déjà des objets :
	```` python
	>>> ma_liste = [5, 4.2, True, "Toto"]
	````

Une liste en python est un objet {==**mutable**==}, c'est-à-dire qu'on peut modifier. On peut y ajouter un élément, en retirer un, en modifier un en particulier, etc.

Un tuple se crée à l'aide des parenthèses `(` et `)`, mais il doit déjà être rempli, car **il ne peut pas être modifié** (il n'est pas **mutable**, ni ajout, ni suppression, ni modification d'éléments) :

```` python
>>> mon_tuple = (12, 45, -13, "Bob")
````

#### Accès à un élément

Dans une liste ou un tuple, on peut accéder à un objet grâce à son **indice**, tout comme pour les chaines de caractères :

```` python
>>> ma_liste[3]
'Toto'
>>> mon_tuple[2]
-13
````

Les règles d'accès sont identiques à celles des chaines, et l'erreur `IndexError` signifie que vous essayez de chercher en dehors de la liste ou du tuple.

#### Ajouter un élément à une liste à la dernière position

``` python
>>> ma_liste = [5, 4.2, True, "Toto"]
>>> ma_liste.append(7)
>>> ma_liste
[5, 4.2, True, 'Toto', 7]

```
#### Supprimer le dernier élément

``` python
>>> ma_liste = [5, 4.2, True, "Toto"]
>>> ma_liste.pop()
'Toto' # l'élément est renvoyé dans l'espace des objets courants
# et donc perdu s'il n'est pas réaffecté.
>>> ma_liste
[5, 4.2, True]

```

#### Modifier un élément d'indice donné :
``` python
>>> ma_liste = [5, 4.2, True, "Toto"]
>>> ma_liste[1] = "Abracadabra"
>>> ma_liste
[5, 'Abracadabra', True, 'Toto']

```

### Exercices sur les chaines de caractères et les séquences

Les exercices sont disponibles sur le notebook Capytale [23b2-3809144](https://capytale2.ac-paris.fr/web/c/23b2-3809144){target="_blank"}.


## Interactions avec l'utilisateur, transtypage des données, notions de formatage des chaines de caractères

### Afficher à l'écran

Jusqu'à présent, les seules choses que nous avons obtenues dans le terminal étaient des affichages simples des objets attachés à un nom connu. Il est possible de personnaliser, de différer, et de multiplier les affichages grâce à la fonction *native* `print()`.

Par exemple, essayez le code suivant :

``` python
a = 25
print(a)
b = 30
print(b)
print(a+b)
```

La fonction `print` prend entre parenthèses un objet et l'écrit **sous la forme d'une chaine de caractères** dans la console. Cela signifie que la fonction `print` **ne crée pas de nouvel objet !**

Il est possible d'afficher plusieurs objets, en les séparant par une virgule. Testez par exemple le code suivant :

``` python
a = 25
b = 30
print(a, "+", b, "=", a+b)
```

!!! tip "Formatage des chaines de caractères"
	On voit qu'il est possible de mêler affichage de variables (par définition pouvant changer) et de textes fixes, en utilisant les virgules. 

	Mais cette pratique est parfois source de nombreuses erreurs de syntaxe (oubli de virgules, ou bien virgules placées entre guillemets, etc.).

	Il est possible, et **même recommandé**, d'utiliser le {==**formatage des chaines de caractères**==} de Python !

	Essayez le code ci-dessous

	``` python
	a = 5
	b = 8
	c = 9
	print(f"La variable a contient {a}.")
	print(f"La variable b contient {b}.")
	print(f"Le produit de a et b est : {a}x{b} = {a*b}.")
	print(f"Le produit de a et de la somme de b et c est : {a}x({b}+{c}) = {a*(b+c)}.")
	```


	Une chaine de caractères est formatée automatiquement par Python à condition que :

	* la chaine soit préfixée par `f` ;
	* les variables à remplacer soient situées entre {==**accolades**==}.

	```` python
	f"La variable a contient {a}."
	````
	
	On a ici une chaine de caractère créée en remplaçant le **nom** de la variable situé entre accolades par **l'objet auquel elle est reliée**. La [documentation python](https://docs.python.org/fr/3/tutorial/inputoutput.html){: target="_blank"} vous donnera toutes les subtilités nécessaires. 
	
	Ainsi, la sortie écrite par le programme dans la console est devenue bien plus compréhensible.

!!! tip "Les accolades"

	Vous utiliserez beaucoup les accolades en Python, pour les obtenir sur un clavier AZERTY :
	
	* `{` s'obtient par ++alt-graph+single-quote++ ;
	* `}` s'obtient par ++alt-graph+equal++ ;

### Demander à l'utilisateur de saisir quelque chose au clavier

Pour demander une saisie clavier à un utilisateur, on utilise la fonction **built-in** `input()`, prenant *éventuellement* en **argument** une chaine de caractères. Cette fonction `input` **interrompt le programme** et **attend une saisie clavier** de l'utilisateur·trice, et retourne cette saisie sous la forme d'une chaine de caractères dès que la touche ++return++ est pressée.

``` python
nom = input("Entrez votre nom :")
print(f"Votre nom est {nom}")
```


Il faut cependant être attentif·ve à ce qui est réalisé par la fonction `input()`. En effet, le **retour** effectué par cette fonction est renvoyé sous la forme de chaine de caractères, ce qui peut poser un problème comme, par exemple, dans la situation ci-dessous :

``` python
nb = input("Entrez un nombre entier :")
print(2*nb)
```


Pour lever cette ambiguïté, nous sommes parfois obligés d'effectuer un {==**transtypage des données**==}, c'est-à-dire une modification du **type** de la valeur de retour, avec l'aide des fonctions **natives** suivantes :

* `str()`
* `int()`
* `float()`
* `bool()`
* ...

Par exemple :

``` python
saisie = input("Entrez un nombre entier :")
nb = int(saisie)
print(2*nb)
```
Ici on crée une variable `saisie`, de type `str`, qui récupère la saisie de l'utilisateur. La variable `nb` est elle créée en transtypant le contenu de la variable `saisie` en un `int`, c'est-à-dire en un nombre entier.

Ceci ne lève cependant pas tous les problèmes, puisque si l'utilisateur·trice saisit une chaine de caractères qui ne contient pas que des chiffres, celle-ci ne pourra pas être transtypée en nombre entier et le programme renverra une erreur.

!!! question "Exercice"

	1. Créez un dossier `NSI` dans votre dossier `Document`.
	2. Créez dans le dossier `NSI` un dossier `Bases_Python`.
	3. Dans ce dossier, créez un nouveau script Thonny, que vous sauvegarderez sous le nom `multiplication.py`.
	4. Dans ce script, écrivez un programme qui :

		* demande deux nombres entiers à l'utilisateur·trice et les stocke dans des variables `a` et `b` ;
		* donne le produit des deux nombres saisis, ainsi que le type du résultat, sous la forme d'une chaine de caractères telle que la suivante si l'utilisateur·trice a saisi 4 pour `a` et 3 pour `b` :
		
			```python
		 	"4 x 3 = 12 résultat de type <class 'int'> "
			```

	