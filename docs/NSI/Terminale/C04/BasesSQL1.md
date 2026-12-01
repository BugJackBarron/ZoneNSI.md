# Commandes de base en SQL : créations de tables et types de données

Une utilisation efficace des bases de données relationnelles n'est réalisable qu'avec un {==**SGBDR**==} (*Système de Gestion de Bases de Données Relationnelles*), c'est-à-dire un logiciel offrant :

* la définition des données sous forme de relations ;
* la manipulation des données par un langage déclaratif ;
* l’administration des données.

Dans ce chapitre, nous nous contenterons d'utiliser de manière sommaire des fonctionnalités de SGBDR offertes :

* soit par les notebooks [Capytale](https://capytale2.ac-paris.fr/web/accueil){target="_blank"} ;
* soit par le logiciel portable [DB Browser for SQLite](https://sqlitebrowser.org/dl/){target="_blank"} ;
* soit par l'intermédiaire de modules python.



## Du modèle relationnel à la base de données : une première approche




SQL (*Structured Query Language*) est directement inspiré du modèle relationnel défini dans la [partie précédente](ModeleRelationnel.md){target="_blank"}. Ce langage est standardisé par la norme `ISO/IEC 9075`, dont la dernière version date de [2016](https://www.iso.org/fr/standard/63555.html){target="_blank"}.

La syntaxe du SQL est volontairement *verbeuse* et proche de l'anglais standard. Nous allons montrer dans les exemples suivants la création d'une table, l'insertion d'éléments ainsi que quelques requêtes simples sur cette base de données.


!!! question "Une première approche du SQL"

	Rendez-vous dans le [bac-à-sable SQL](https://capytale2.ac-paris.fr/web/c/4df6-948322){target="_blank"} (Code `4df6-948322`) sur Capytale.
	


!!! example "Exemple : Création de la table `usager`"
	Les lignes de code SQL suivantes permettent la création d'une {==**table**==} `usager`, qui correspond globalement à la **relation** `Usager` telle que définie par le schéma :
	
	!!! quote ""
		Usager(nom *String*, prénom *String*, email *String*, cp *String*, adresse *String*, inscription *Date*, <span style="border-bottom-width: 1px;border-bottom-style: solid;">code_barre *String*</span>)
	

	```` SQL
	CREATE TABLE usager (nom VARCHAR(90),
						 prenom VARCHAR(90),
						 email VARCHAR(60),
						 cp VARCHAR(5),
						 adresse VARCHAR(90),
						 inscription DATE,
						 code_barre CHAR(15) PRIMARY KEY);
	````

	On envoie ici au SGBD un ordre SQL de création de table, par l’intermédiaire de la commande `CREATE TABLE`.
	Le nom de la table sera `usager`. Cette table contiendra des {==**colonnes**==} (ou {==**champs**==}) qui correspondent aux **attributs** de la relation.

	* La première colonne `nom` est définie comme étant du type `VARCHAR`, c'est-à-dire chaine de caractères, avec une contrainte de longueur maximale de 90 caractères. Il en est de même pour les 5 premières colonnes, avec différentes contraintes de longueur.
	* La colonne `inscription` est définie comme étant du type `DATE`.
	* La dernière colonne `code_barre` est définie comme étant du type `CHAR` de longueur 15 (exactement), auquel on adjoint la contrainte `PRIMARY KEY`, qui indique simplement qu'il s'agit bien de la **clé primaire** de la relation.
	
	On remarque que {==**l'ordre se termine par un `;`**==}.
	
!!! tip "SQL et casse des caractères"
	SQL est **insensible à la casse**. Il aurait été tout aussi efficace d'écrire `create table` ou `CrEaTE tABlE`.
	
	De fait certaines règles de bonnes pratiques sont à suivre :
	
	* les mots réservés de SQL sont écrits en  **majuscules** ;
	* les attributs sont écrits en **minuscules**, ainsi que les noms de tables[^nomTables] ;
	* les noms d'attributs et de tables ne pouvant contenir d'espaces, ceux-ci sont remplacés par le caractère `_` (*underscore*) ;
	* les noms de table sont écrits au singulier.

	[^nomTables]: tout le monde n'est pas forcément d'accord sur ce point. Certains mettent une majuscule à la première lettre du nom de la table...
	
!!! example "Exemple : insertions de lignes"
	Les lignes SQL suivantes permettent l'insertion de trois {==**lignes**==}  dans la table `usager`, qui correspondent à trois **entités** de la relation `Usager`.
	
	```` SQL
	INSERT INTO usager VALUES
	('Pavie', 'Auguste', 'auguste.pavie@ggp.fr', '22200', '13 rue Anatole Le Braz, Guingamp', '2024-11-09', '012345678910111'),
	('Prevert', 'Jacques', 'jacques.prevert@ggp.fr', '22200', '58 Rue de la Trinité, Guingamp', '2024-11-10', '012345678910112'),
	('Camus', 'Albert', 'albert.camus@grace', '22205', '2 Rue de Kerpaour, Grâces', '2024-10-09', '012345678910113')
	;

	````
	
	Chacune des **lignes** est un tuple, chaque composante correspondant à la **colonne** définie dans l'ordre de création de table, **dans l'ordre de définition** (NB : *il existe un moyen d'être plus explicite et de s'affranchir de l'ordre*, que nous verrons plus tard).

	Vous pouvez constater que dans la troisième ligne, l'email n'est pas correctement écrit. Nous n'avons pour l'instant pas mis de contraintes supplémentaires sur le {==**champ**==} `email`, donc le SGBD acceptera cette entrée comme correcte.
	
!!! example "Exemple : Première requête"

	Nous allons maintenant interroger cette table par l'intermédiaire d'une {==**requête**==} (*query* en anglais) : 
	
	```` SQL
	SELECT 
    nom, prenom
	FROM
    usager;    
	````
	Cette requête renvoie le résultat suivant :
		
	| nom | prenom |
	| --- | --- | 
	| Pavie | Auguste |
	| Prevert | Jacques |
	| Camus | Albert |
	
	c'est-à-dire une {==**table**==} avec les attributs `nom` et `prenom`.
	
!!! warning "Différences entre modèle relationnel et SQL"
	
	Formellement, SQL n'est pas aussi strict que le modèle relationnel. En effet une table ne doit pas obligatoirement posséder une **clé primaire**.

	La conséquence directe de ce choix est une **violation de la contrainte de relation**, et il est tout à fait possible d'avoir des doublons dans une table, ce qui sera toléré par SQL. Mais c'est une mauvaise pratique !
	
	
## Types de données en SQL

Selon le SGBD utilisé, certaines libertés sont prises par rapport aux standards édictés par l'ISO. On peut néanmoins dégager des constantes dans les différents types utilisés :

### Types numériques

!!! abstract "Types numériques"

	De manière générale, le standard SQL définit des types numériques représentant de manière *exacte* ou *approchée*.

	| nom du type | exact/approché | description |
	| :---: | :---: | :--- |
	| `SMALLINT` | exact | Entiers signés sur 16 bits ($-32~768$ à $32~767$) |
	| `INT` ou `INTEGER` | exact | Entiers signés sur 32 bits ($-2~147~483~648$ à $2~147~483~647$) |
	| `BIGINT` | exact | Entiers signés sur 64 bits ($\simeq -9\times 10^{18}$ à $\simeq 9\times 10^{18}$) |
	| `DECIMAL(t,f)` | exact | Décimal signé de $t$ chiffres dont $f$ après la virgule |
	| `REAL` | approché | Flottant sur 32 bits ($-3,40\times 10^{38}$ à $3,40\times 10^{38}$)  |
	| `DOUBLE PRECISION` | approché | Flottant sur 64 bits ($-1,79\times 10^{308}$ à $1,79\times 10^{308}$)  |

	On peut noter le cas particulier du type `DECIMAL(t,f)`, qui permet du calcul en valeur exacte, par exemple sur des sommes d'argent. Par exemple, l'utilisation du type `DECIMAL(5,2)` permettra de travailler avec des sommes de $-999,99$ € à $999,99$ €.


### Types textes
	
!!! abstract "Types textes"
	
	En SQL, les chaines de caractères sont délimitées par des guillemets simples `'`. Il est possible d'*échapper* un guillemet simple en le doublant, comme par exemple dans `'n''oubliez pas d''échapper'`.
	Il est possible d'insérer un caractère *retour chariot* dans une chaine pour avoir des chaines multi-lignes.

	| nom du type | description |
	| :---: | :--- |
	| `CHAR(n)` | Chaine d'exactement $n$ caractères |
	| `VARCHAR(n)` | Chaine d'au plus $n$ caractères |
	| `TEXT` | Chaine de taille quelconque |
	
	
	* La taille maximale dépend du SGBD, mais tous supportent au moins $8~000$ caractères. La valeur minimale pour $n$ est 1.
	* Pour le type `CHAR(n)`, si la chaine stockée est de longueur inférieure à $n$, on complète la chaine **à droite** par le nombre d'espaces nécessaires.
	* Le type `TEXT` est en fait un type `VARCHAR` de la dimension maximale supportée par le SGBD.
	
### Types booléens
	
!!! abstract "Type Booléen"
	Selon les SGBD, le type booléen est inégalement supporté. Dans notre cas cette année, on supposera qu'il l'est correctement (mais il existe de nombreuses possibilités pour le simuler, par exemple avec un type `SMALLINT` où $0$ représente `False` et le reste `True`).
	
### Types temporels

!!! abstract "Types temporels"
	Comme déjà évoqué dans la partie précédente, les types temporels représentent parfois un cauchemar pour les programmeur.euse.s...
	
	Nous nous contenterons ici d'aborder de manière très superficielle ces types :
	
	| nom du type | description |
	| :---: | :--- |
	| `DATE` | Une date au format `'AAAA-MM-JJ'` |
	| `TIME` | Une heure au format `'hh:mm:ss'` |
	| `TIMESTAMP` | Un instant au format `'AAAA-MM-JJ hh:mm:ss'`  |
	
	Une propriété intéressante du type `DATE` est qu'il supporte l'addition correctement. Si `d` est du type `DATE`, `d+7` produira une date correspondant à 7 jours après `d`, en changeant jours, mois et années correctement.
	
### Type `NULL`

Une valeur `NULL` existe en SQL et correspond à l'absence de donnée. Elle s'utilise comme la valeur `None` en Python. Elle est juste **interdite pour les clés primaires**.

Il est possible de tester si une valeur est nulle ou non grâce aux commandes `IS NULL` ou `IS NOT NULL`.

## Créations et suppressions de tables

### Création de tables

!!! abstract "Création de tables"
	La création d'une table se fait par l'intermédiaire de la commande suivante :
	
	```` SQL
	CREATE TABLE nom_table (attribut_1 domaine_1 contrainte_1_1 contrainte_1_2 ...,
							attribut_2 domaine_2 contrainte_2_1 contrainte_2_2 ...,
							...,
							attribut_n domaine_n contrainte_n_1...,
							contrainte_globale_1,
							...,
							contrainte_globale_n);
	````
	
	Une définition d'attributs consiste en :
	
	* la donnée d'un *nom* d'attribut (obligatoire) ;
	* la donnée d'un *domaine* (obligatoire) ;
	* la donnée de contraintes sur cet attribut (optionnel).
	
	Une contrainte qui porterait sur plusieurs attributs (par exemple une définition de clé primaire sur plusieurs attributs) est **reportée en fin de définition**, avant la parenthèse fermante.
	
!!! example "Exemple avec clé primaire simple" 
	La relation `Livre` suivante ![relationLivre](relationLivre3.png){: style="width:15%;"} peut être créée en SQL par la commande suivante :
	
	```` SQL
	CREATE TABLE Livre (titre VARCHAR(200),
						editeur VARCHAR(50),
						annee SMALLINT,
						ISBN CHAR(14) PRIMARY KEY);						
	````
	On remarque l'utilisation de 14 caractères exactement pour l'ISBN.
	
!!! question "Exécution de code"

	Dans le bac à sable SQL, créer la table `Livre`.
	
!!! example "Exemple avec clé primaire et clés étrangères"
	Maintenant que nous avons créé les tables `Usager` et `Livre`, nous pouvons créer la table `Emprunt` telle que définie dans le schéma ![relationEmprunt.png](relationEmprunt.png){: style="width:15%;"}
	
	```` SQL
	CREATE TABLE Emprunt (	code_barre CHAR(15) REFERENCES usager(code_barre),
							ISBN CHAR(14) PRIMARY KEY REFERENCES Livre(ISBN),
							retour DATE);
	````
	
!!! question "Création de code"

	Créer le code SQL nécessaire pour obtenir la table `Auteur` correspondant  à la relation ![relationAuteur.png](relationAuteur.png){: style="width:15%;"}
	
!!! example "Exemple de création de clé primaire avec de multiples attributs"

	Pour la table `Auteur_de` définie par ![relationAuteur_de.png](relationAuteur_de.png){: style="width:15%;"}, on peut utiliser le code suivant :
	
	```` SQL
	CREATE TABLE Auteur_de ( idA INT REFERENCES Auteur(idA),
							ISBN CHAR(14) REFERENCES Livre(ISBN),
							PRIMARY KEY(idA, ISBN));
	````
	
### Suppressions de tables

!!! abstract "Suppression de tables"

	Pour supprimer une table, il suffit d'utiliser :
	
	```` SQL
	DROP TABLE nom_de_la_table;
	````
	
	Attention toutefois, **il n'est pas possible de supprimer une table si elle sert de référence pour une clé étrangère !** Cela violerait une **contrainte de référence**.
	
### Nouvelles Contraintes d'intégrité



Nous avons vu l'utilisation de `PRIMARY KEY` et `REFERENCES`, qui permettent de définir les contraintes de relation et de références. Il est possible de rajouter en SQL d'autres types de contraintes.


#### Contraintes d'unicité et de non-nullité

Entre autres :
	
* il est possible de préciser qu'un attribut (une colonne en langage SQL) ne peut être vide, en ajoutant la contrainte `NOT NULL` ;
* de même il est possible de préciser qu'un attribut ne peut exister en doublon, en ajoutant la contrainte `UNIQUE`.

Ainsi, la table `Usager` peut être redéfinie par :

```` SQL
CREATE TABLE usager (nom VARCHAR(90) NOT NULL,
					 prenom VARCHAR(90) NOT NULL,
					 email VARCHAR(60) NOT NULL UNIQUE,
					 cp VARCHAR(5) NOT NULL,
					 adresse VARCHAR(90),
					 inscription DATE NOT NULL,
					 code_barre CHAR(15) PRIMARY KEY);
````

Ainsi redéfinie, tous les attributs sauf l'adresse doivent être renseignés (la clé primaire ne devant pas être vide par nature). De plus l'email ne peut être qu'unique (ce qui risque de poser des problèmes pour certains couples ou pour des inscriptions d'enfants avec l'email de leur parent).

#### Clé primaire et auto-incrémentation


Pour les {==**clés primaires numériques**==} et correspondant au type `INTEGER`[^intouinteger], il est possible de ne pas avoir à saisir à la main cette valeur. Ainsi, à chaque ajout d'une ligne (donc d'une **entité**) dans la table, une nouvelle valeur de clé parmi celles disponibles sera automatiquement fournie. Par exemple pour la table `Auteur` :

```` SQL
CREATE TABLE Auteur (nom VARCHAR(90) NOT NULL,
					prenom VARCHAR(90) NOT NULL,
					idA INTEGER PRIMARY KEY );

````

[^intouinteger]: du moins sur les versions `SQLite`, seul le type `INTEGER` permet une auto-incrémentation d'une clé primaire. Le type `INT` ne semble pas supporté (voir [ici](https://www.sqlite.org/datatype3.html){target="_blank"} et [là](https://stackoverflow.com/questions/7337882/what-is-the-difference-between-sqlite-integer-data-types-like-int-integer-bigi){target="_blank"}).

Dans ce cas, l'insertion sera faite avec une structure d'entité plus spécifique :

```` SQL
INSERT INTO Auteur(nom, prenom) VALUES
('Tolkien', 'JRR'),
('Dick', 'Philip K.'),
('Adams', 'Douglas');
````

On constate alors par la requête suivante la bonne insertion du champ `idA` :

```` SQL
SELECT * FROM Auteur;
````

Par défaut l'incrémentation commence à 1.


 
??? warning "Auto-incrément -> Vieille version non viable en SQLite"

	Pour les {==**clés primaires numériques**==}, il est possible d'ajouter la contrainte d'{==**auto-incrémentation**==} de cet identifiant. Ainsi, à chaque ajout d'une ligne (donc d'une **entité**)  dans la table, une nouvelle valeur de clé sera automatiquement fournie. Par exemple pour la table `Auteur` :

	```` SQL
	CREATE TABLE Auteur (nom VARCHAR(90) NOT NULL,
						prenom VARCHAR(90) NOT NULL,
						idA INTEGER PRIMARY KEY AUTO_INCREMENT);
	````

	Par défaut l'incrémentation commence à 1.





#### Contraintes spécifiques

Il est aussi possible de placer certaines contraintes spécifiques lors de la création d'une table, grâce au mot clé `CHECK` suivi d'une formule booléenne. Par exemple, si on souhaite introduire les années de naissance et de décès des auteurs, il est possible d'utiliser l'instruction suivante :

```` SQL
CREATE TABLE Auteur (nom VARCHAR(90) NOT NULL,
					 prenom VARCHAR(90) NOT NULL,
					 idA INTEGER PRIMARY KEY ,
					 naissance SMALLINT,
					 deces SMALLINT,
					 CHECK (naissance IS NULL OR deces IS NULL OR naissance < deces) );
````

Ainsi, on vérifie qu'il n'y a pas d'erreurs sur une date de naissance postérieure à une date de décès.

On notera que cette contrainte s'écrit **directement après la dernière définition d'attributs** et que l'expression booléenne est entre parenthèses.	

!!! question "Mise à jour des tables"
	Dans le bac à sable, mettre à jour les tables afin qu'elles correspondent aux dernières instructions données.
	
	
## Insertions, modifications et suppressions de lignes

### Insertion de lignes

!!! abstract "Insertion de données"
	
	Pour insérer des données dans une table existante, on utilise l'instruction `INSERT INTO`. Il existe deux possibilités pour insérer des données :
	
	* En insérant les valeurs sans préciser le nom des colonnes :
	
		````SQL
		INSERT INTO nom_table VALUES (valeur_1, valeur_2, ..., valeur_n);
		````
		les valeurs seront insérées dans l'ordre défini lors de la création de la table.
	
	* En insérant les valeurs en précisant les colonnes concernées :
	
		```` SQL
		INSERT INTO nom_table(attribut1, attribut3) VALUES (valeur1, valeur3);
		````
		
		Ici les valeurs ne seront insérées que dans les colonnes qui correspondent au nom donné.
		
!!! example "Exemple d'insertions"
	
	* Insertion complète :
		```` SQL
		INSERT INTO Livre VALUES("Dune", "Pocket", 2021, "978-2266320542");
		````
		Les informations fournies seront insérées dans l'ordre `titre`, `éditeur`, `année` et `ISBN`.
	* Insertion selon les colonnes :
		```` SQL
		INSERT INTO Livre(ISBN, titre) VALUES("978-2070319015", "H2G2, tome 1 : Le Guide du voyageur galactique ");
		````
		Seules les colonnes `ISBN` et `titre` sont renseignées. Les autres seront mises à une valeur `NULL`.

!!! warning 
	Il est à noter que les contraintes d'intégrité sont vérifiées lors de l'insertion. Une instruction du type :

	````SQL
	INSERT INTO Auteur(nom, prenom, naissance, deces) VALUES ("ADAMS", "Douglas", 2001, 1952);
	````

	donnera une erreur par violation d'intégrité[^Baleine], la date de naissance étant supérieure à la date de décès.

[^Baleine]: Pauvre [Marvin](https://fr.wikipedia.org/wiki/Marvin_(Le_Guide_du_voyageur_galactique)){target="_blank"}... 

### Mise à jour de lignes

!!! abstract "Mise à jour de données"

	Pour modifier des lignes déjà présentes dans une table, on utilise l'ordre `UPDATE` :

	```` SQL
	UPDATE nom_table
	SET attribut1 = nouvelle_valeur1,
		attribut2 = nouvelle_valeur2,
		...
	WHERE conditions;
	````

	Seules les lignes vérifiant les conditions de la clause `WHERE` sont modifiées, et seules les colonnes citées après `SET` changent de valeur.

!!! example "Exemple : corriger un email"

	Nous avions inséré dans la table `usager` une adresse email incorrecte pour Albert Camus. La requête suivante :

	```` SQL
	SELECT nom, prenom, email FROM usager WHERE code_barre = '012345678910113';
	````

	donne comme table résultat :

	| nom | prenom | email |
	| --- | --- | --- |
	| Camus | Albert | albert.camus@grace |

	Pour corriger cet email, on utilise l'ordre suivant :

	```` SQL
	UPDATE usager
	SET email = 'albert.camus@grace.fr'
	WHERE code_barre = '012345678910113';
	````

	et une nouvelle exécution de la même requête renvoie bien :

	| nom | prenom | email |
	| --- | --- | --- |
	| Camus | Albert | albert.camus@grace.fr |

	On remarque que la condition porte sur la **clé primaire** : on est ainsi certain de ne modifier qu'une seule ligne.

!!! example "Exemple : compléter plusieurs colonnes"

	Le livre *H2G2* a été inséré plus haut sans éditeur ni année (ces colonnes valent donc `NULL`). On peut les compléter en une seule instruction :

	```` SQL
	UPDATE Livre
	SET editeur = 'Folio',
		annee = 2005
	WHERE ISBN = '978-2070319015';
	````

!!! warning "Attention à la clause `WHERE`"

	* L'**oubli** de la clause `WHERE` **modifie toutes les lignes** de la table ! Par exemple `UPDATE usager SET cp = '22200';` donne le même code postal à tous les usagers.
	* Les contraintes d'intégrité sont vérifiées lors d'une mise à jour comme lors d'une insertion : il est impossible, par exemple, de donner à un usager un email déjà utilisé si la colonne `email` est déclarée `UNIQUE`.

### Suppression de lignes

!!! abstract "Suppression de données"

	Pour supprimer les lignes vérifiant une condition donnée, on utilise l'ordre :

	```` SQL
	DELETE FROM nom_table WHERE conditions;
	````

!!! example "Exemple"

	Supposons que Jacques Prévert ait emprunté le livre *Dune* :

	```` SQL
	INSERT INTO Emprunt VALUES ('012345678910112', '978-2266320542', '2024-12-01');
	````

	La requête suivante :

	```` SQL
	SELECT * FROM Emprunt WHERE code_barre = '012345678910112';
	````

	donne la table suivante en réponse :

	| code_barre | ISBN | retour |
	| --- | --- | --- |
	| 012345678910112 | 978-2266320542 | 2024-12-01 |

	Lorsque le livre est rendu, on supprime la ligne correspondante :

	```` SQL
	DELETE FROM Emprunt WHERE ISBN = '978-2266320542';
	````

	Une nouvelle exécution de la requête précédente renvoie alors une table **vide**.

!!! warning "Quelques points de remarques"

	* L'**oubli** de la clause `WHERE` **supprime toutes les données** de la table ! Cependant la table existe encore et il est possible d'y insérer de nouvelles données. Pour supprimer complètement une table, il faut utiliser l'instruction `DROP TABLE nom_table;` vue plus haut.
	* Il est impossible de supprimer une ligne dont l'absence violerait la **contrainte de référence** (clé étrangère)[^pragma]. Par exemple, **tant que** le livre *Dune* est présent dans la table `Emprunt`, l'ordre suivant échoue :

		```` SQL
		DELETE FROM Livre WHERE ISBN = '978-2266320542';
		````

		Il faut d'abord supprimer la ligne correspondante dans la table `Emprunt`.

[^pragma]: Attention, avec `SQLite` la vérification des clés étrangères est désactivée par défaut. Il faut l'activer avec l'instruction `PRAGMA foreign_keys = ON;` au début de la session.

!!! info "Tout ou rien"

	Si un ordre devant supprimer (ou modifier) plusieurs lignes rencontre à un moment une erreur, alors **toutes les suppressions (ou modifications) effectuées par cet ordre sont annulées** ! On parle d'exécution de type &laquo; tout ou rien &raquo;.

## Exercices

!!! question "Exercice 1 : une vidéothèque"
	=== "Énoncé"
		On souhaite gérer la vidéothèque personnelle d'un cinéphile. Pour chaque film, on veut conserver :

		* un identifiant numérique `id_film`, attribué automatiquement ;
		* le titre du film (au plus 150 caractères, obligatoire) ;
		* le nom du réalisateur (au plus 90 caractères) ;
		* l'année de sortie ;
		* la durée en minutes ;
		* le prix d'achat en euros, connu **au centime près**, et toujours inférieur à $1~000$ € ;
		* la date à laquelle le film a été ajouté à la collection ;
		* le fait que le film ait déjà été vu ou non.

		Répondre aux questions suivantes :

		1. Pour chaque information, choisir le type SQL le plus adapté en justifiant brièvement.
		2. Écrire l'instruction SQL de création de la table `film`.
		3. Ajouter une contrainte garantissant que la durée est strictement positive.

	=== "Solution"
		1. Choix des types :

			| colonne | type | justification |
			| :---: | :---: | :--- |
			| `id_film` | `INTEGER PRIMARY KEY` | entier, auto-incrémenté par `SQLite` |
			| `titre` | `VARCHAR(150) NOT NULL` | texte de longueur variable, obligatoire |
			| `realisateur` | `VARCHAR(90)` | texte de longueur variable |
			| `annee` | `SMALLINT` | entier qui tient largement sur 16 bits |
			| `duree` | `SMALLINT` | idem |
			| `prix` | `DECIMAL(5,2)` | valeur **exacte** de $0,00$ à $999,99$ |
			| `ajout` | `DATE` | une date `'AAAA-MM-JJ'` |
			| `vu` | `BOOLEAN` | vrai ou faux |

		2. et 3. :

			```` SQL
			CREATE TABLE film (id_film INTEGER PRIMARY KEY,
							   titre VARCHAR(150) NOT NULL,
							   realisateur VARCHAR(90),
							   annee SMALLINT,
							   duree SMALLINT,
							   prix DECIMAL(5,2),
							   ajout DATE,
							   vu BOOLEAN,
							   CHECK (duree > 0));
			````

			On pourrait aussi écrire `duree SMALLINT CHECK (duree > 0)` directement dans la définition de la colonne.

!!! question "Exercice 2 : une station météo"
	=== "Énoncé"
		Un réseau de stations météorologiques enregistre des relevés. Chaque station est identifiée par un code d'**exactement** 5 caractères (par exemple `'GGP01'`). Un relevé contient :

		* le code de la station ;
		* l'instant précis du relevé (date **et** heure) ;
		* la température en degrés Celsius, avec **un chiffre après la virgule** (entre $-99,9$ et $99,9$) ;
		* le taux d'humidité, en pourcentage entier ;
		* la pression atmosphérique en hectopascals, sous forme d'un nombre à virgule (une valeur approchée suffit) ;
		* le fait qu'il pleuve ou non au moment du relevé ;
		* un commentaire libre, de longueur quelconque, éventuellement absent.

		Une station ne peut faire qu'un seul relevé à un instant donné.

		1. Quelle est la clé primaire de cette relation ?
		2. Écrire l'instruction SQL de création de la table `releve`, en choisissant les types adaptés.
		3. Ajouter une contrainte vérifiant que l'humidité est comprise entre $0$ et $100$.

	=== "Solution"
		1. Aucun attribut seul ne suffit : une station fait plusieurs relevés, et plusieurs stations peuvent relever au même instant. La clé primaire est donc le couple (`station`, `instant`).

		2. et 3. :

			```` SQL
			CREATE TABLE releve (station CHAR(5),
								 instant TIMESTAMP,
								 temperature DECIMAL(3,1),
								 humidite SMALLINT,
								 pression REAL,
								 pluie BOOLEAN,
								 commentaire TEXT,
								 PRIMARY KEY (station, instant),
								 CHECK (humidite >= 0 AND humidite <= 100));
			````

			* `CHAR(5)` car le code a une longueur fixe ;
			* `TIMESTAMP` car on a besoin de la date **et** de l'heure ;
			* `DECIMAL(3,1)` : 3 chiffres dont 1 après la virgule, soit de $-99,9$ à $99,9$ ;
			* `REAL` pour une valeur approchée ;
			* `TEXT` pour une chaine de longueur quelconque ; sans contrainte `NOT NULL`, le commentaire peut valoir `NULL`.

!!! question "Exercice 3 : faire vivre la vidéothèque"
	=== "Énoncé"
		On reprend la table `film` de l'exercice 1.

		1. Insérer les films suivants en une seule instruction, sans renseigner `id_film` :

			| titre | realisateur | annee | duree | prix | ajout | vu |
			| --- | --- | --- | --- | --- | --- | --- |
			| Les Temps modernes | Charlie Chaplin | 1936 | 87 | 9.99 | 2024-09-02 | vrai |
			| Alien | Ridley Scott | 1979 | 117 | 12.50 | 2024-09-15 | faux |
			| Le Voyage de Chihiro | Hayao Miyazaki | 2001 | 125 | 14.99 | 2024-10-01 | vrai |

		2. Insérer le film *Interstellar* de Christopher Nolan, sorti en 2014, dont on ne connait ni le prix ni la date d'ajout.
		3. On vient de regarder *Alien* : mettre à jour la table en conséquence.
		4. Le film *Interstellar* a été acheté 15,90 € le 24 décembre 2024, et dure 169 minutes. Compléter sa ligne en **une seule** instruction.
		5. Pour une revente, on décide de baisser de 10 % le prix de tous les films sortis avant 1980. Écrire l'instruction correspondante.
		6. On se sépare de tous les films déjà vus. Écrire l'instruction correspondante, puis indiquer combien de lignes il reste dans la table.
		7. Que se passerait-il si l'on exécutait l'instruction `INSERT INTO film(realisateur, annee) VALUES ('Jacques Tati', 1958);` ? Justifier.
		8. Que se passerait-il si l'on oubliait la clause `WHERE` dans l'instruction de la question 6 ?

	=== "Solution"
		1. Les booléens s'écrivent `TRUE` et `FALSE`, les dates comme des chaines :

			```` SQL
			INSERT INTO film(titre, realisateur, annee, duree, prix, ajout, vu) VALUES
			('Les Temps modernes', 'Charlie Chaplin', 1936, 87, 9.99, '2024-09-02', TRUE),
			('Alien', 'Ridley Scott', 1979, 117, 12.50, '2024-09-15', FALSE),
			('Le Voyage de Chihiro', 'Hayao Miyazaki', 2001, 125, 14.99, '2024-10-01', TRUE);
			````

		2. Les colonnes non citées vaudront `NULL` :

			```` SQL
			INSERT INTO film(titre, realisateur, annee, vu)
			VALUES ('Interstellar', 'Christopher Nolan', 2014, FALSE);
			````

		3. ```` SQL
			UPDATE film SET vu = TRUE WHERE titre = 'Alien';
			````

			(si l'on connait son identifiant, il est encore plus sûr d'écrire `WHERE id_film = 2`).

		4. ```` SQL
			UPDATE film
			SET prix = 15.90,
				ajout = '2024-12-24',
				duree = 169
			WHERE titre = 'Interstellar';
			````

		5. La nouvelle valeur peut être calculée à partir de l'ancienne :

			```` SQL
			UPDATE film SET prix = prix * 0.9 WHERE annee < 1980;
			````

			Seuls *Les Temps modernes* et *Alien* sont concernés.

		6. ```` SQL
			DELETE FROM film WHERE vu = TRUE;
			````

			Après la question 3, *Les Temps modernes*, *Alien* et *Le Voyage de Chihiro* ont été vus : il ne reste qu'**une seule** ligne, celle d'*Interstellar*.

		7. La colonne `titre` est déclarée `NOT NULL` : l'insertion est **refusée** par le SGBD, car elle violerait une contrainte d'intégrité.

		8. **Toutes** les lignes de la table seraient supprimées. La table `film` existerait toujours, mais serait vide.
