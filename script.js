// --- BANQUE DE QUESTIONS (52 questions intégrées) ---
const bonnesReponsesExistantes = {
    q1: "a", q2: "b", q3: "b", q4: "a", q5: "b", q6: "b", q7: "a", q8: "b", q9: "a", q10: "a",
    q11: "a", q12: "b", q13: "a", q14: "b", q15: "a", q16: "b", q17: "a", q18: "a", q19: "a", q20: "b",
    q21: "a", q22: "a", q23: "c", q24: "a", q25: "a", q26: "a", q27: "a", q28: "a", q29: "a", q30: "b",
    q31: "a", q32: "b", q33: "a", q34: "a", q35: "a", q36: "b", q37: "b", q38: "b", q39: "a", q40: "b",
    q41: "a", q42: "a", q43: "a", q44: "a", q45: "a", q46: "b", q47: "a", q48: "a", q49: "b", q50: "a",
    q51: "a", q52: "a"
};

const explicationsExistantes = [
    "HTML signifie HyperText Markup Langage.",
    "CSS permet de mettre en forme les pages web.",
    "Un site statique envoie directement les fichiers (HTML, CSS, JS) sans exécution de code backend par requête.",
    "Sous Linux, les noms de fichiers distinguent majuscules et minuscules ; Index.html et index.html sont deux noms différents.",
    "FTP permet le transfert de fichier.",
    "Lire .value sur null déclenche une erreur d'exécution qui interrompt le script.",
    "Sur un conteneur flex en ligne, justify-content: flex-end aligne les éléments à droite.",
    "Vérifier la session à l'arrivée sur la page et vider la session au clic sur déconnexion bloque l'accès non autorisé.",
    "localStorage stocke des chaînes ; JSON.stringify() convertit le tableau en texte structuré.",
    "Si aucune case n'est cochée, querySelector renvoie null ; vérifier ce cas évite une erreur avant d'afficher l'alerte.",
    "L'attribut for d'un label relie l'étiquette à l'id du champ correspondant.",
    "required empêche la soumission d'un formulaire tant que le champ n'est pas renseigné.",
    "Un id est unique par document, tandis qu'une class peut être appliquée à plusieurs éléments.",
    "fieldset regroupe des contrôles liés et legend définit leur titre.",
    "defer télécharge le script sans bloquer l'analyse du HTML et l'exécute une fois le document analysé.",
    "L'attribut hidden masque l'élément tant qu'il est actif.",
    "readonly interdit la modification directe tout en gardant le champ lisible et sélectionnable.",
    "charset=\"UTF-8\" assure le bon affichage des caractères accentués et spéciaux.",
    "margin contrôle l'espacement extérieur autour d'un élément.",
    "En border-box, width inclut le padding et la bordure.",
    "justify-content: flex-end aligne les éléments vers la fin de l'axe principal (à droite en row).",
    ":hover s'applique lorsque le pointeur survole l'élément.",
    "Un sélecteur d'id (#...) a une spécificité supérieure à une classe (. ...) ou un type (p).",
    "cursor: pointer affiche la main indiquant un élément cliquable.",
    "visibility: hidden cache l'élément sans libérer son espace ; display: none le retire du flux.",
    "getElementById cible un élément via son id.",
    "event.preventDefault() empêche l'action par défaut du formulaire pour exécuter la logique JS.",
    "localStorage reste après fermeture de l'onglet ; sessionStorage est lié à l'onglet en cours.",
    "JSON.parse() transforme une chaîne JSON en structure JavaScript.",
    "=== compare la valeur et le type sans conversion implicite.",
    "find() retourne le premier élément correspondant ou undefined.",
    "some() teste si au moins un élément vérifie le prédicat.",
    "querySelector renvoie null si aucun élément ne correspond.",
    "textContent définit le texte brut sans interpréter de balises.",
    "Tout code côté client est visible dans le navigateur : les secrets doivent rester côté serveur.",
    "L'opérateur + avec une chaîne concatène \"5\" et 3 en \"53\".",
    "Le tableau contient 3 éléments, donc length vaut 3.",
    "sessionStorage.clear() efface les clés de session, donc getItem renvoie ensuite null.",
    "Appeler addEventListener sur null provoque une TypeError.",
    "\"1234\" !== \"1234\" est faux car les deux chaînes sont identiques.",
    "(4 / 5) * 20 vaut 16.",
    "Définir hidden = false rend la zone visible.",
    "users.some(...) renvoie true car un objet a l'email \"b@test.com\".",
    "class=\"=Question\" introduit un '=' au début du nom de classe.",
    "La boucle i de 1 à 3 affiche \"q1\", \"q2\", puis \"q3\".",
    "L'indice 1 du tableau [\"a\", \"b\"] correspond à \"b\".",
    "justify-content: space-between espace les éléments entre le début et la fin.",
    "Mettre disabled = true empêche toute modification des champs input.",
    "Avec ||, null est falsy, donc l'expression retourne \"Invité\".",
    "Si !choix est vrai (aucune case cochée), \"Vide\" est affiché.",
    "La session est vidée puis le navigateur navigue vers connexion.html.",
    "Sans prénom dans sessionStorage, l'utilisateur est redirigé vers connexion.html."
];

const questions52 = [
    {
        q: "Quelle est la caractéristique principale d'un site web purement statique ?",
        options: {
            a: "Les fichiers sont servis tels quels par le serveur sans exécution de code côté serveur",
            b: "Il interdit l'utilisation de JavaScript dans le navigateur",
            c: "Il nécessite obligatoirement une base de données SQL"
        },
        rep: bonnesReponsesExistantes.q1,
        exp: explicationsExistantes[0]
    },
    {
        q: "Quel langage permet de mettre en forme une page web ?",
        options: {
            a: "HTML",
            b: "CSS",
            c: "FTP"
        },
        rep: bonnesReponsesExistantes.q2,
        exp: explicationsExistantes[1]
    },
    {
        q: "Que fait un serveur sur un site statique lors d'une requête ?",
        options: {
            a: "Il compile le HTML à la volée",
            b: "Il envoie directement les fichiers (HTML, CSS, JS) sans backend par requête",
            c: "Il supprime le cache du navigateur"
        },
        rep: bonnesReponsesExistantes.q3,
        exp: explicationsExistantes[2]
    },
    {
        q: "Sur un site statique hébergé sous Linux, que se passe-t-il si action=\"Index.html\" alors que le fichier est index.html ?",
        options: {
            a: "Erreur 404 car les noms de fichiers sont sensibles à la casse",
            b: "Redirection automatique vers la racine",
            c: "Le navigateur ignore la casse"
        },
        rep: bonnesReponsesExistantes.q4,
        exp: explicationsExistantes[3]
    },
    {
        q: "Quel protocole est utilisé pour le transfert de fichiers ?",
        options: {
            a: "HTTP",
            b: "FTP",
            c: "CSS"
        },
        rep: bonnesReponsesExistantes.q5,
        exp: explicationsExistantes[4]
    },
    {
        q: "Que se passe-t-il si document.getElementById(\"cmdp\") vaut null et qu'on lit .value ?",
        options: {
            a: "Il renvoie une chaîne vide",
            b: "Une erreur d'exécution interrompt le script",
            c: "Il crée automatiquement le champ"
        },
        rep: bonnesReponsesExistantes.q6,
        exp: explicationsExistantes[5]
    },
    {
        q: "Quelle propriété CSS aligne un bouton à droite dans un conteneur flex en ligne ?",
        options: {
            a: "justify-content: flex-end;",
            b: "text-align: center;",
            c: "float: top;"
        },
        rep: bonnesReponsesExistantes.q7,
        exp: explicationsExistantes[6]
    },
    {
        q: "Quelle précaution bloque l'accès non autorisé sur une page de QCM statique ?",
        options: {
            a: "Cacher le bouton de connexion en CSS",
            b: "Vérifier la session à l'arrivée et la vider à la déconnexion",
            c: "Renommer script.js"
        },
        rep: bonnesReponsesExistantes.q8,
        exp: explicationsExistantes[7]
    },
    {
        q: "Pourquoi utiliser JSON.stringify() avant d'enregistrer les utilisateurs dans localStorage ?",
        options: {
            a: "Convertir le tableau en chaîne structurée pour localStorage",
            b: "Chiffrer le mot de passe en SHA-512",
            c: "Supprimer les doublons automatiquement"
        },
        rep: bonnesReponsesExistantes.q9,
        exp: explicationsExistantes[8]
    },
    {
        q: "Pourquoi vérifier si input[name=\"q1\"]:checked est null avant de lire .value ?",
        options: {
            a: "Éviter une erreur si aucune case n'est cochée",
            b: "Forcer le navigateur à cocher la case a",
            c: "Accélérer la boucle for"
        },
        rep: bonnesReponsesExistantes.q10,
        exp: explicationsExistantes[9]
    },
    {
        q: "Quel attribut d'un <label> relie l'étiquette à un <input id=\"email\"> ?",
        options: {
            a: "for=\"email\"",
            b: "name=\"email\"",
            c: "href=\"email\""
        },
        rep: bonnesReponsesExistantes.q11,
        exp: explicationsExistantes[10]
    },
    {
        q: "Quel rôle joue l'attribut required sur un champ de formulaire ?",
        options: {
            a: "Il applique un fond rouge",
            b: "Il empêche la soumission tant que le champ est vide",
            c: "Il verrouille le champ en lecture seule"
        },
        rep: bonnesReponsesExistantes.q12,
        exp: explicationsExistantes[11]
    },
    {
        q: "Quelle est la différence principale entre id et class en HTML ?",
        options: {
            a: "id est unique sur la page, class peut être partagée",
            b: "class est unique, id est répétable",
            c: "Aucune différence"
        },
        rep: bonnesReponsesExistantes.q13,
        exp: explicationsExistantes[12]
    },
    {
        q: "Quelles balises regroupent des champs liés et définissent leur titre ?",
        options: {
            a: "<section> et <header>",
            b: "<fieldset> et <legend>",
            c: "<div> et <span>"
        },
        rep: bonnesReponsesExistantes.q14,
        exp: explicationsExistantes[13]
    },
    {
        q: "Quel est l'intérêt de defer sur <script src=\"script.js\" defer></script> ?",
        options: {
            a: "Télécharger sans bloquer et exécuter après l'analyse du HTML",
            b: "Exécuter le script avant la lecture du HTML",
            c: "Désactiver le cache du script"
        },
        rep: bonnesReponsesExistantes.q15,
        exp: explicationsExistantes[14]
    },
    {
        q: "Que fait l'attribut booléen hidden sur un élément HTML ?",
        options: {
            a: "Il le rend obligatoire",
            b: "Il masque l'élément tant qu'il est actif",
            c: "Il le met en gras"
        },
        rep: bonnesReponsesExistantes.q16,
        exp: explicationsExistantes[15]
    },
    {
        q: "À quoi sert l'attribut readonly sur un champ input ?",
        options: {
            a: "Interdire la modification directe tout en gardant la lecture",
            b: "Masquer le texte avec des étoiles",
            c: "Supprimer le champ à la soumission"
        },
        rep: bonnesReponsesExistantes.q17,
        exp: explicationsExistantes[16]
    },
    {
        q: "Quel est le rôle de <meta charset=\"UTF-8\"> ?",
        options: {
            a: "Afficher correctement les accents et caractères spéciaux",
            b: "Définir la taille de la police",
            c: "Lier le fichier CSS"
        },
        rep: bonnesReponsesExistantes.q18,
        exp: explicationsExistantes[17]
    },
    {
        q: "Quelle propriété CSS crée un espace extérieur autour d'un élément ?",
        options: {
            a: "margin",
            b: "padding",
            c: "border-radius"
        },
        rep: bonnesReponsesExistantes.q19,
        exp: explicationsExistantes[18]
    },
    {
        q: "Avec box-sizing: border-box, width: 300px et padding: 20px, quelle est la largeur totale ?",
        options: {
            a: "340px",
            b: "300px",
            c: "260px"
        },
        rep: bonnesReponsesExistantes.q20,
        exp: explicationsExistantes[19]
    },
    {
        q: "En display: flex; flex-direction: row, que fait justify-content: flex-end ?",
        options: {
            a: "Aligne les enfants à l'extrémité droite",
            b: "Centre verticalement",
            c: "Inverse l'ordre des lignes"
        },
        rep: bonnesReponsesExistantes.q21,
        exp: explicationsExistantes[20]
    },
    {
        q: "Quel sélecteur cible un bouton au passage de la souris ?",
        options: {
            a: "button:hover",
            b: "button:focus-visible",
            c: "button::after"
        },
        rep: bonnesReponsesExistantes.q22,
        exp: explicationsExistantes[21]
    },
    {
        q: "Quelle règle CSS a la plus forte spécificité ?",
        options: {
            a: "p",
            b: ".carte",
            c: "#boutonValider"
        },
        rep: bonnesReponsesExistantes.q23,
        exp: explicationsExistantes[22]
    },
    {
        q: "Quelle propriété CSS affiche une main au survol d'un élément cliquable ?",
        options: {
            a: "cursor: pointer;",
            b: "pointer-events: none;",
            c: "user-select: none;"
        },
        rep: bonnesReponsesExistantes.q24,
        exp: explicationsExistantes[23]
    },
    {
        q: "Quelle différence entre visibility: hidden et display: none ?",
        options: {
            a: "visibility garde l'espace, display retire l'élément du flux",
            b: "display garde l'espace, visibility supprime le DOM",
            c: "Ils ont exactement le même effet"
        },
        rep: bonnesReponsesExistantes.q25,
        exp: explicationsExistantes[24]
    },
    {
        q: "Quelle méthode récupère un élément HTML via son id ?",
        options: {
            a: "document.getElementById(\"identifiant\")",
            b: "document.getElementsByName(\"identifiant\")",
            c: "window.find(\"identifiant\")"
        },
        rep: bonnesReponsesExistantes.q26,
        exp: explicationsExistantes[25]
    },
    {
        q: "Pourquoi appeler event.preventDefault() sur submit ?",
        options: {
            a: "Empêcher le rechargement natif avant le traitement JS",
            b: "Effacer localStorage",
            c: "Valider le formulaire sans JS"
        },
        rep: bonnesReponsesExistantes.q27,
        exp: explicationsExistantes[26]
    },
    {
        q: "Quelle différence entre localStorage et sessionStorage ?",
        options: {
            a: "localStorage persiste après fermeture, sessionStorage est lié à l'onglet",
            b: "sessionStorage persiste plus longtemps",
            c: "Ils sont identiques"
        },
        rep: bonnesReponsesExistantes.q28,
        exp: explicationsExistantes[27]
    },
    {
        q: "Quelle méthode convertit une chaîne JSON en objet ou tableau JS ?",
        options: {
            a: "JSON.parse()",
            b: "JSON.stringify()",
            c: "Object.freeze()"
        },
        rep: bonnesReponsesExistantes.q29,
        exp: explicationsExistantes[28]
    },
    {
        q: "Quel opérateur vérifie l'égalité stricte (valeur et type) ?",
        options: {
            a: "==",
            b: "===",
            c: "!="
        },
        rep: bonnesReponsesExistantes.q30,
        exp: explicationsExistantes[29]
    },
    {
        q: "Quelle méthode de tableau renvoie le premier élément correspondant ?",
        options: {
            a: "find()",
            b: "push()",
            c: "join()"
        },
        rep: bonnesReponsesExistantes.q31,
        exp: explicationsExistantes[30]
    },
    {
        q: "Quelle méthode teste si au moins un élément respecte une condition ?",
        options: {
            a: "every()",
            b: "some()",
            c: "pop()"
        },
        rep: bonnesReponsesExistantes.q32,
        exp: explicationsExistantes[31]
    },
    {
        q: "Que renvoie querySelector('input[name=\"q1\"]:checked') si rien n'est coché ?",
        options: {
            a: "null",
            b: "false",
            c: "0"
        },
        rep: bonnesReponsesExistantes.q33,
        exp: explicationsExistantes[32]
    },
    {
        q: "Quelle propriété DOM modifie le texte brut sans interpréter de balises ?",
        options: {
            a: "textContent",
            b: "innerHTML",
            c: "outerHTML"
        },
        rep: bonnesReponsesExistantes.q34,
        exp: explicationsExistantes[33]
    },
    {
        q: "Pourquoi un site 100 % statique ne peut-il pas cacher un secret côté client ?",
        options: {
            a: "Tout le code HTML/CSS/JS est visible dans le navigateur",
            b: "Le navigateur bloque les variables",
            c: "JavaScript interdit les chaînes"
        },
        rep: bonnesReponsesExistantes.q35,
        exp: explicationsExistantes[34]
    },
    {
        q: "Que vaut \"5\" + 3 en JavaScript ?",
        options: {
            a: "8",
            b: "\"53\"",
            c: "NaN"
        },
        rep: bonnesReponsesExistantes.q36,
        exp: explicationsExistantes[35]
    },
    {
        q: "Que vaut [12, 16, 14].length ?",
        options: {
            a: "2",
            b: "3",
            c: "42"
        },
        rep: bonnesReponsesExistantes.q37,
        exp: explicationsExistantes[36]
    },
    {
        q: "Après sessionStorage.clear(), que renvoie getItem(\"prenom\") ?",
        options: {
            a: "\"Amina\"",
            b: "null",
            c: "undefined"
        },
        rep: bonnesReponsesExistantes.q38,
        exp: explicationsExistantes[37]
    },
    {
        q: "Que se passe-t-il si addEventListener est appelé sur null ?",
        options: {
            a: "Une TypeError survient",
            b: "L'élément est créé",
            c: "Rien ne se passe"
        },
        rep: bonnesReponsesExistantes.q39,
        exp: explicationsExistantes[38]
    },
    {
        q: "Que vaut \"1234\" !== \"1234\" ?",
        options: {
            a: "true",
            b: "false",
            c: "null"
        },
        rep: bonnesReponsesExistantes.q40,
        exp: explicationsExistantes[39]
    },
    {
        q: "Que vaut (4 / 5) * 20 ?",
        options: {
            a: "16",
            b: "15",
            c: "80"
        },
        rep: bonnesReponsesExistantes.q41,
        exp: explicationsExistantes[40]
    },
    {
        q: "Que fait zone.hidden = false ?",
        options: {
            a: "Rend l'élément visible",
            b: "Supprime l'élément du DOM",
            c: "Désactive le bouton"
        },
        rep: bonnesReponsesExistantes.q42,
        exp: explicationsExistantes[41]
    },
    {
        q: "Que renvoie users.some(u => u.email === \"b@test.com\") si l'email existe ?",
        options: {
            a: "true",
            b: "false",
            c: "-1"
        },
        rep: bonnesReponsesExistantes.q43,
        exp: explicationsExistantes[42]
    },
    {
        q: "Quel problème présente <div class=\"=Question\"> ?",
        options: {
            a: "Le '=' parasite au début du nom de classe gêne le ciblage",
            b: "Il manque l'attribut type",
            c: "La balise div est fermée deux fois"
        },
        rep: bonnesReponsesExistantes.q44,
        exp: explicationsExistantes[43]
    },
    {
        q: "Que fait for (let i = 1; i <= 3; i++) { console.log(\"q\" + i); } ?",
        options: {
            a: "Affiche q1, q2 puis q3",
            b: "Affiche q0, q1, q2",
            c: "Boucle infinie"
        },
        rep: bonnesReponsesExistantes.q45,
        exp: explicationsExistantes[44]
    },
    {
        q: "Que vaut JSON.parse('[\"a\",\"b\"]')[1] ?",
        options: {
            a: "\"a\"",
            b: "\"b\"",
            c: "undefined"
        },
        rep: bonnesReponsesExistantes.q46,
        exp: explicationsExistantes[45]
    },
    {
        q: "Que fait justify-content: space-between en flex ?",
        options: {
            a: "Répartit les éléments du début à la fin avec espace entre eux",
            b: "Colle tous les éléments au centre",
            c: "Cache le dernier élément"
        },
        rep: bonnesReponsesExistantes.q47,
        exp: explicationsExistantes[46]
    },
    {
        q: "Que fait input.disabled = true ?",
        options: {
            a: "Empêche toute modification du champ",
            b: "Efface la valeur saisie",
            c: "Change la couleur du texte"
        },
        rep: bonnesReponsesExistantes.q48,
        exp: explicationsExistantes[47]
    },
    {
        q: "Que vaut null || \"Invité\" ?",
        options: {
            a: "null",
            b: "\"Invité\"",
            c: "undefined"
        },
        rep: bonnesReponsesExistantes.q49,
        exp: explicationsExistantes[48]
    },
    {
        q: "Si !choix est vrai (aucune case cochée), que se passe-t-il ?",
        options: {
            a: "La question est marquée non traitée / Vide",
            b: "Le score passe à 20",
            c: "La page se ferme"
        },
        rep: bonnesReponsesExistantes.q50,
        exp: explicationsExistantes[49]
    },
    {
        q: "Que fait sessionStorage.clear(); window.location.href = \"connexion.html\"; ?",
        options: {
            a: "Vide la session puis redirige vers connexion.html",
            b: "Enregistre le mot de passe dans localStorage",
            c: "Recharge uniquement le CSS"
        },
        rep: bonnesReponsesExistantes.q51,
        exp: explicationsExistantes[50]
    },
    {
        q: "Pourquoi rediriger vers connexion.html si sessionStorage.getItem(\"prenom\") est absent ?",
        options: {
            a: "Aucune session active n'est présente",
            b: "Le fichier qcm.html est introuvable",
            c: "localStorage est plein"
        },
        rep: bonnesReponsesExistantes.q52,
        exp: explicationsExistantes[51]
    }
];

const epreuvesConcours = [
    "Culture générale",
    "Histoire-Géographie",
    "Math",
    "Physique-Chimie",
    "SVT",
    "Français",
    "Psychotechnique",
    "QCM-mélangé"
];

const sousModulesConfig = {
    Informatique: ["Web Static", "Réseau Sans Fil", "Gestion de ProjetInformatique", "Programmation Système"],
    Math: ["Analyse", "Algèbre", "Probabilités"],
    Physique: ["Electromagnétisme", "Thermodynamique", "optique"],
    Chimie: ["chimie minéral", "chimie organique"]
};

const banqueQuestions = {
    Concours: {
        "Culture générale": [{ q: "Quelle est la capitale administrative du Burkina Faso ?", options: { a: "Bobo-Dioulasso", b: "Ouagadougou", c: "Koudougou", d: "Ouahigouya" }, rep: "b", exp: "Ouagadougou est la capitale politique et administrative du pays." },
        { q: "Quel était l'ancien nom officiel du Burkina Faso avant le 4 août 1984 ?", options: { a: "République du Soudan", b: "Haute-Volta", c: "Côte-de-l'Or", d: "Dahomey" }, rep: "b", exp: "Le pays s'appelait la Haute-Volta jusqu'au changement de nom du 4 août 1984." },
        { q: "En quelle année la Haute-Volta a-t-elle accédé à l'indépendance ?", options: { a: "1958", b: "1960", c: "1962", d: "1975" }, rep: "b", exp: "L'indépendance a été proclamée le 5 août 1960." },
        { q: "Que signifie l'expression « Burkina Faso » ?", options: { a: "Terre des grands fleuves", b: "Pays des hommes intègres", c: "Cité des collines", d: "Royaume du Sahel" }, rep: "b", exp: "« Burkina » (mooré) et « Faso » (dioula) se traduisent par « pays des hommes intègres »." },
        { q: "Quelle est la devise officielle du Burkina Faso ?", options: { a: "Liberté, Égalité, Fraternité", b: "Unité, Progrès, Justice", c: "La Patrie ou la Mort, nous vaincrons", d: "Travail, Paix, Solidarité" }, rep: "c", exp: "La devise historique révolutionnaire est « La Patrie ou la Mort, nous vaincrons »." },
        { q: "Quelle est la monnaie utilisée au Burkina Faso ?", options: { a: "Le Naira", b: "Le Cedi", c: "Le Franc CFA (XOF)", d: "Le Dirham" }, rep: "c", exp: "Le Burkina Faso utilise le franc CFA d'Afrique de l'Ouest (XOF)." },
        { q: "Combien de régions administratives compte le Burkina Faso depuis la réforme de juillet 2025 ?", options: { a: "13 régions", b: "15 régions", c: "17 régions", d: "20 régions" }, rep: "c", exp: "Le découpage administratif est passé de 13 à 17 régions en juillet 2025." },
        { q: "Combien de provinces compte le Burkina Faso depuis la réforme de juillet 2025 ?", options: { a: "45 provinces", b: "47 provinces", c: "50 provinces", d: "52 provinces" }, rep: "b", exp: "Le pays compte désormais 47 provinces." },
        { q: "Quel pays frontalier se trouve au nord et au nord-ouest du Burkina Faso ?", options: { a: "Le Ghana", b: "Le Mali", c: "Le Togo", d: "Le Bénin" }, rep: "b", exp: "Le Mali borde le Burkina Faso au nord et à l'ouest." },
        { q: "Quel pays frontalier se trouve au sud du Burkina Faso, parmi ces propositions ?", options: { a: "Le Niger", b: "Le Ghana", c: "L'Algérie", d: "Le Sénégal" }, rep: "b", exp: "Le Ghana est l'un des pays limitrophes au sud." },
        { q: "Quel est le surnom de la ville de Bobo-Dioulasso ?", options: { a: "La cité du cavalier rouge", b: "Sya (capitale économique)", c: "La ville aux sept collines", d: "La perle du Sahel" }, rep: "b", exp: "Bobo-Dioulasso (Sya) est la capitale économique et culturelle de l'Ouest." },
        { q: "Quel est le surnom de Ouagadougou ?", options: { a: "Sya", b: "La cité de Sira", c: "La cité du cavalier rouge", d: "La ville lumière" }, rep: "c", exp: "Ouagadougou est souvent surnommée la cité du cavalier rouge." },
        { q: "Quel est le point culminant du Burkina Faso ?", options: { a: "Le pic de Nahouri", b: "Le Ténakourou", c: "Les dômes de Fabédougou", d: "Le mont Nimba" }, rep: "b", exp: "Le mont Ténakourou (dans le Sud-Ouest / Cascades) est le point culminant." },
        { q: "Quels sont les trois grands bassins fluviaux historiques du pays (autrefois Volta) ?", options: { a: "Niger, Sénégal, Gambie", b: "Mouhoun, Nakambé, Nazinon", c: "Comoé, Bandama, Sassandra", d: "Chari, Logone, Bénoué" }, rep: "b", exp: "Les Volta ont été rebaptisées Mouhoun (Volta Noire), Nakambé (Volta Blanche) et Nazinon (Volta Rouge)." },
        { q: "Quel célèbre festival de cinéma se tient tous les deux ans à Ouagadougou ?", options: { a: "SIAO", b: "FESPACO", c: "FESMA", d: "FITMO" }, rep: "b", exp: "Le FESPACO est le Festival panafricain du cinéma et de la télévision de Ouagadougou." },
        { q: "Quel salon international dédié à l'artisanat africain a lieu à Ouagadougou ?", options: { a: "FESPACO", b: "SIAO", c: "SNC", d: "FITD" }, rep: "b", exp: "Le SIAO est le Salon international de l'artisanat de Ouagadougou." },
        { q: "Quelle manifestation culturelle majeure se déroule à Bobo-Dioulasso ?", options: { a: "La Semaine nationale de la culture (SNC)", b: "Le Festival du désert", c: "Les Rencontres de Bamako", d: "Le Masa" }, rep: "a", exp: "La SNC met à l'honneur les arts, danses et traditions du Burkina Faso." },
        { q: "Quel site archéologique en pierre sèche est inscrit au patrimoine mondial de l'UNESCO ?", options: { a: "Les pics de Sindou", b: "Les ruines de Loropéni", c: "La mare aux hippopotames", d: "Le barrage de Bagré" }, rep: "b", exp: "Les ruines de Loropéni figurent parmi les sites classés UNESCO du pays." },
        { q: "Quel ensemble transfrontalier d'aires protégées incluant le Burkina Faso est classé UNESCO ?", options: { a: "Parc du Niokolo-Koba", b: "Complexe W-Arly-Pendjari", c: "Parc des Virunga", d: "Réserve du Dja]," }, rep: "b", exp: "Le complexe W-Arly-Pendjari est un bien naturel transfrontalier UNESCO." },
        { q: "Quel instrument traditionnel à cordes pincées est emblématique de l'aire mandingue au Burkina Faso ?", options: { a: "La kora", b: "Le violon", c: "La harpe celtique", d: "La cornemuse" }, rep: "a", exp: "La kora est un instrument majeur de la tradition musicale mandingue." },
        { q: "Quel tissu traditionnel tissé à la main est un symbole culturel fort du Burkina Faso ?", options: { a: "Le Kente", b: "Le Faso Dan Fani", c: "Le Bogolan malien", d: "Le Wax hollandais" }, rep: "b", exp: "Le Faso Dan Fani est le pagne tissé traditionnel burkinabè." },
        { q: "Quel est le surnom de l'équipe nationale de football du Burkina Faso ?", options: { a: "Les Lions de la Teranga", b: "Les Étalons", c: "Les Aigles", d: "Les Fennecs" }, rep: "b", exp: "En référence à la jument Nyonsga du royaume de Yatenga / mythe fondateur." },
        { q: "En quelle année le Burkina Faso a-t-il atteint la finale de la CAN ?", options: { a: "1998", b: "2013", c: "2022", d: "Les deux : 2013 (et demi-finaliste en 1998/2021)" }, rep: "b", exp: "Les Étalons ont disputé la finale de la CAN en 2013 en Afrique du Sud." },
        { q: "Qui était l'historien et homme politique burkinabè auteur de « Ki-Zerbo : À quand l'Afrique ? » ?", options: { a: "Henri Zongo", b: "Joseph Ki-Zerbo", c: "Maurice Yaméogo", d: "Norbert Zongo" }, rep: "b", exp: "Joseph Ki-Zerbo est une figure majeure de l'historiographie africaine." },
        { q: "Qui fut le premier président de la République de Haute-Volta indépendante ?", options: { a: "Sangoulé Lamizana", b: "Maurice Yaméogo", c: "Thomas Sankara", d: "Saye Zerbo" }, rep: "b", exp: "Maurice Yaméogo a dirigé le pays à l'indépendance en 1960." },
        { q: "Qui a prononcé le célèbre discours contre la dette africaine à Addis-Abeba en 1987 ?", options: { a: "Thomas Sankara", b: "Blaise Compaoré", c: "Yennenga", d: "Jean-Baptiste Ouédraogo" }, rep: "a", exp: "Thomas Sankara a prononcé ce discours lors du sommet de l'OUA en juillet 1987." },
        { q: "Qui est la figure légendaire fondatrice associée à l'histoire du royaume mossi ?", options: { a: "La princesse Yennenga", b: "Queen Amina", c: "Sarraounia", d: "Nzinga" }, rep: "a", exp: "Yennenga est la mère d'Ouedraogo, figure fondatrice du Moogho." },
        { q: "Quel est le nom du palais traditionnel du Mogho Naba à Ouagadougou ?", options: { a: "Le palais de Kosyam", b: "Le palais du Mogho Naba (Bendogo / Dapoya)", c: "La Maison du Peuple", d: "Le musée national" }, rep: "b", exp: "Le Mogho Naba réside dans son palais historique à Ouagadougou." },
        { q: "Quelle institution est chargée de la régulation de la communication au Burkina Faso ?", options: { a: "Le CSC", b: "La BCEAO", c: "L'UEMOA", d: "La CEDEAO" }, rep: "a", exp: "Le Conseil supérieur de la communication (CSC) figure parmi les institutions nationales." },
        { q: "Quelle institution veille au contrôle de la constitutionnalité des lois ?", options: { a: "Le Conseil constitutionnel", b: "La Grande Chancellerie", c: "Le CIL", d: "Le SIAO" }, rep: "a", exp: "Le Conseil constitutionnel est une institution clé de l'État." },
        { q: "Quelle banque centrale émet le franc CFA (XOF) pour le Burkina Faso ?", options: { a: "BEAC", b: "BCEAO", c: "BAD", d: "Banque de France" }, rep: "b", exp: "La Banque centrale des États de l'Afrique de l'Ouest (BCEAO) gère le XOF." },
        { q: "Quel produit minier est devenu l'un des tout premiers postes d'exportation du Burkina Faso ?", options: { a: "Le pétrole brut", b: "L'or", c: "La bauxite", d: "Le diamant" }, rep: "b", exp: "L'or occupe une place centrale dans les exportations burkinabè." },
        { q: "Quelle culture de rente agricole reste historiquement importante au Burkina Faso ?", options: { a: "Le cacao", b: "Le coton", c: "L'hévéa", d: "Le café robusta" }, rep: "b", exp: "Le coton est l'une des principales cultures de rente du pays." },
        { q: "Quel plat local à base de farine (mil, sorgho ou maïs) accompagne souvent les sauces ?", options: { a: "Le tô", b: "Le couscous de blé", c: "La paella", d: "Le pho" }, rep: "a", exp: "Le tô est un aliment de base très répandu au Burkina Faso." },
        { q: "Quelle boisson locale fermentée est traditionnellement préparée à base de sorgho rouge ?", options: { a: "Le bissap", b: "Le dolo (tchapalo)", c: "Le zom-koom", d: "Le ginger beer" }, rep: "b", exp: "Le dolo est une boisson traditionnelle à base de mil/sorgho." },
        { q: "Quelle boisson sans alcool à base de farine de mil et d'épices est très appréciée à Ouagadougou ?", options: { a: "Le zom-koom", b: "L'espresso", c: "Le maté", d: "Le kéfir" }, rep: "a", exp: "Le zom-koom (« eau de mil ») est une boisson rafraîchissante typique." },
        { q: "Quel climat domine majoritairement au Burkina Faso ?", options: { a: "Équatorial humide", b: "Tropical (soudanien au sud, sahélien au nord)", c: "Méditerranéen", d: "Montagnard alpin" }, rep: "b", exp: "Le pays présente un gradient climatique du soudanien au sud au sahélien au nord." },
        { q: "Quelles sont les deux grandes saisons qui rythment l'année au Burkina Faso ?", options: { a: "Printemps et automne", b: "Saison sèche et saison des pluies", c: "Mousson d'hiver et cyclone", d: "Gel et dégel" }, rep: "b", exp: "L'année est marquée par une saison sèche et une saison humide/pluvieuse." },
        { q: "Quelle ville est un grand carrefour ferroviaire et universitaire du Centre-Ouest ?", options: { a: "Koudougou", b: "Dori", c: "Fada N'Gourma", d: "Tenkodogo" }, rep: "a", exp: "Koudougou est la troisième grande ville du pays, située sur l'axe vers l'Ouest." },
        { q: "Quel monument célèbre de Ouagadougou rend hommage aux monuments d'Afrique ?", options: { a: "Le monument des Martyrs", b: "La tour Eiffel", c: "Le jet d'eau du Roi Fahd", d: "L'obélisque de Louxor" }, rep: "a", exp: "Le monument des Martyrs est un repère urbain majeur à Ouagadougou." },
        { q: "Quelle langue est la langue officielle de travail la plus répandue dans l'administration ?", options: { a: "L'anglais", b: "Le français", c: "Le portugais", d: "L'arabe" }, rep: "b", exp: "Le français reste très utilisé dans l'administration et l'enseignement supérieur." },
        { q: "Parmi ces propositions, laquelle est une langue nationale du Burkina Faso ?", options: { a: "Le mooré", b: "Le zoulou", c: "L'amharique", d: "Le swahili" }, rep: "a", exp: "Le mooré, le dioula et le fulfuldé font partie des principales langues nationales." },
        { q: "Quel est l'indicatif téléphonique international du Burkina Faso ?", options: { a: "+225", b: "+226", c: "+223", d: "+227" }, rep: "b", exp: "L'indicatif téléphonique du Burkina Faso est +226." },
        { q: "Quel est le domaine internet national de premier niveau (ccTLD) du Burkina Faso ?", options: { a: ".bf", b: ".ci", c: ".ml", d: ".ne" }, rep: "a", exp: "Les sites officiels et nationaux utilisent l'extension .bf." },
        { q: "Quel parc animalier burkinabè est réputé pour ses hippopotames près de Bobo-Dioulasso ?", options: { a: "La mare aux hippopotames (Bala)", b: "Le parc Kruger", c: "Le Serengeti", d: "Etosha" }, rep: "a", exp: "La forêt classée de la mare aux hippopotames se situe dans l'Ouest du pays." },
        { q: "Quelle organisation régionale d'intégration économique rassemble des pays d'Afrique de l'Ouest ?", options: { a: "SADC", b: "CEDEAO", c: "CEMAC", d: "EAC" }, rep: "b", exp: "La CEDEAO est l'organisation régionale ouest-africaine (avec l'UEMOA sur le volet monétaire)." },
        { q: "Quel écrivain et cinéaste burkinabè est connu pour ses œuvres engagées et le cinéma ?", options: { a: "Idrissa Ouédraogo", b: "Chinua Achebe", c: "Wole Soyinka", d: "Ngũgĩ wa Thiong'o" }, rep: "a", exp: "Idrissa Ouédraogo a marqué le cinéma burkinabè et africain (ex. Yaaba, Tilai)." },
        { q: "Quel artiste musicien burkinabè a porté la musique traditionnelle et moderne sur les scènes internationales ?", options: { a: "Victor Démé", b: "Fela Kuti", c: "Youssou N'Dour", d: "Papa Wemba" }, rep: "a", exp: "Victor Démé est une figure emblématique de la chanson burkinabè." },
        { q: "Dans quel domaine le Burkina Faso accueille-t-il régulièrement des rencontres internationales de sculpture ?", options: { a: "La sculpture sur granit à Laongo", b: "La glace", c: "Le verre soufflé", d: "Le marbre blanc" }, rep: "a", exp: "Le site de Laongo est célèbre pour ses sculptures monumentales sur granit." },
        { q: "Quelle est la principale fonction de l'ASCE-LC au Burkina Faso ?", options: { a: "Prévention et lutte contre la corruption", b: "Gestion du trafic aérien", c: "Émission de passeports", d: "Cartographie maritime" }, rep: "a", exp: "L'Autorité supérieure de contrôle d'État et de lutte contre la corruption figure parmi les institutions." },
        { q: "Quel type de relief caractérise la majeure partie du territoire burkinabè ?", options: { a: "Une haute chaîne alpine", b: "Une pénéplaine / plateau peu accidenté", c: "Un archipel volcanique", d: "Une fosse océanique" }, rep: "b", exp: "Le Burkina Faso est majoritairement composé de plateaux et pénéplaines." },
        ],
        "Histoire-Géographie": [ // Histoire du Burkina Faso et de l'Afrique
            { q: "En quelle année la Haute-Volta a-t-elle été créée pour la première fois comme colonie ?", options: { a: "1919", b: "1932", c: "1947", d: "1960" }, rep: "a", exp: "La colonie de Haute-Volta a été créée en 1919 avant d'être démembrée en 1932 puis reconstituée en 1947." },
            { q: "En quelle année la Haute-Volta a-t-elle été reconstituée après son démembrement de 1932 ?", options: { a: "1940", b: "1945", c: "1947", d: "1958" }, rep: "c", exp: "La Haute-Volta a été reconstituée dans ses frontières en septembre 1947." },
            { q: "À quelle date exacte la République de Haute-Volta est-elle devenue indépendante ?", options: { a: "4 août 1984", b: "5 août 1960", c: "11 décembre 1958", d: "1er janvier 1960" }, rep: "b", exp: "L'indépendance a été proclamée le 5 août 1960." },
            { q: "Que commémore la date du 11 décembre 1958 au Burkina Faso ?", options: { a: "La création du FESPACO", b: "La proclamation de la République", c: "Le changement de nom en Burkina Faso", d: "L'indépendance totale" }, rep: "b", exp: "Le 11 décembre 1958 marque la proclamation de la République de Haute-Volta au sein de la Communauté." },
            { q: "Quel empereur célèbre du Mali a effectué un pèlerinage légendaire à La Mecque en 1324 ?", options: { a: "Soundiata Keïta", b: "Mansa Moussa", c: "Askia Mohammed", d: "Sonni Ali Ber" }, rep: "b", exp: "Mansa Moussa (Kankou Moussa) est célèbre pour sa richesse lors de son pèlerinage en 1324." },
            { q: "Quel fondateur est à l'origine de l'Empire du Mali au XIIIe siècle ?", options: { a: "Soundiata Keïta", b: "Samory Touré", c: "Chaka Zoulou", d: "Ousmane Dan Fodio" }, rep: "a", exp: "Soundiata Keïta fonde l'Empire du Mali après la bataille de Kirina (vers 1235)." },
            { q: "Quelle ville historique du Mali était un grand centre intellectuel et universitaire médiéval ?", options: { a: "Tombouctou", b: "Kayes", c: "Sikasso", d: "Mopti" }, rep: "a", exp: "Tombouctou abritait notamment l'université de Sankoré." },
            { q: "Quel grand empire ouest-africain a succédé au Mali au XVe-XVIe siècle autour de Gao ?", options: { a: "L'Empire du Ghana", b: "L'Empire Songhaï", c: "Le royaume du Dahomey", d: "Le royaume Ashanti" }, rep: "b", exp: "L'Empire Songhaï, avec Gao pour capitale, a dominé la région sous Sonni Ali Ber et Askia Mohammed." },
            { q: "Quelle conférence européenne de 1884-1885 a organisé le partage colonial de l'Afrique ?", options: { a: "Conférence de Paris", b: "Conférence de Berlin", c: "Conférence de Londres", d: "Conférence de Vienne" }, rep: "b", exp: "La conférence de Berlin (1884-1885) a fixé les règles de la colonisation en Afrique." },
            { q: "Qui était le résistant ouest-africain fondateur de l'empire Wassoulou au XIXe siècle ?", options: { a: "Samory Touré", b: "Behanzin", c: "Lat Dior", d: "El Hadj Omar Tall" }, rep: "a", exp: "Samory Touré a longtemps résisté à la pénétration coloniale française." },
            { q: "En quelle année l'Organisation de l'unité africaine (OUA) a-t-elle été créée ?", options: { a: "1957", b: "1960", c: "1963", d: "2002" }, rep: "c", exp: "L'OUA a été fondée en mai 1963 à Addis-Abeba, puis remplacée par l'Union africaine en 2002." },
            { q: "Quelle révolution politique a débuté au Burkina Faso le 4 août 1983 ?", options: { a: "La Révolution démocratique et populaire (RDP)", b: "La Révolution industrielle", c: "Le soulèvement de 1966", d: "La Ve République" }, rep: "a", exp: "Le Conseil national de la Révolution (CNR) a dirigé la RDP à partir du 4 août 1983." },
            { q: "Quel événement majeur s'est produit le 3 janvier 1966 en Haute-Volta ?", options: { a: "La création du SIAO", b: "Un soulèvement populaire mettant fin au régime de Maurice Yaméogo", c: "L'indépendance du pays", d: "La réforme des régions" }, rep: "b", exp: "Les manifestations du 3 janvier 1966 ont entraîné la chute du premier président." },
            { q: "Quel pays africain a été le premier au sud du Sahara à obtenir son indépendance en 1957 ?", options: { a: "Le Nigeria", b: "Le Ghana", c: "Le Sénégal", d: "La Côte d'Ivoire" }, rep: "b", exp: "Le Ghana (ancienne Gold Coast) est devenu indépendant en 1957 sous Kwame Nkrumah." },
            { q: "Qui a été le premier président noir d'Afrique du Sud après la fin de l'apartheid ?", options: { a: "Desmond Tutu", b: "Nelson Mandela", c: "Thabo Mbeki", d: "Oliver Tambo" }, rep: "b", exp: "Nelson Mandela a été élu président en 1994." },

            // Histoire mondiale
            { q: "En quelle année a débuté la Première Guerre mondiale ?", options: { a: "1912", b: "1914", c: "1918", d: "1939" }, rep: "b", exp: "La Première Guerre mondiale s'est déroulée de 1914 à 1918." },
            { q: "Quel traité de paix a mis fin à la Première Guerre mondiale en 1919 ?", options: { a: "Traité de Versailles", b: "Traité de Rome", c: "Traité de Maastricht", d: "Traité de Yalta" }, rep: "a", exp: "Le traité de Versailles a été signé en juin 1919." },
            { q: "En quelle année a pris fin la Seconde Guerre mondiale ?", options: { a: "1943", b: "1944", c: "1945", d: "1948" }, rep: "c", exp: "La Seconde Guerre mondiale s'est achevée en 1945." },
            { q: "En quelle année l'Organisation des Nations unies (ONU) a-t-elle été fondée ?", options: { a: "1945", b: "1948", c: "1955", d: "1960" }, rep: "a", exp: "La Charte des Nations unies a été adoptée en 1945 à San Francisco." },
            { q: "En quelle année la Déclaration universelle des droits de l'homme a-t-elle été adoptée ?", options: { a: "1945", b: "1948", c: "1958", d: "1963" }, rep: "b", exp: "Elle a été adoptée le 10 décembre 1948 à Paris." },
            { q: "Quel événement de 1789 a marqué le début de la Révolution française ?", options: { a: "La prise de la Bastille", b: "La bataille de Waterloo", c: "Le couronnement de Napoléon", d: "Le traité de Verdun" }, rep: "a", exp: "La prise de la Bastille a eu lieu le 14 juillet 1789." },
            { q: "Quel mur symbolisait la Guerre froide en Europe jusqu'à sa chute en 1989 ?", options: { a: "Le mur d'Hadrien", b: "Le mur de Berlin", c: "La ligne Maginot", d: "La Grande Muraille" }, rep: "b", exp: "Le mur de Berlin est tombé le 9 novembre 1989." },
            { q: "Quelle conférence de 1955 en Indonésie a marqué l'émergence du mouvement des non-alignés ?", options: { a: "Conférence de Bandung", b: "Conférence de Genève", c: "Conférence de Potsdam", d: "Conférence de Bretton Woods" }, rep: "a", exp: "La conférence de Bandung (1955) a réuni des pays d'Asie et d'Afrique." },
            { q: "Quelle invention du XVe siècle par Gutenberg a révolutionné la diffusion du savoir ?", options: { a: "La machine à vapeur", b: "L'imprimerie à caractères mobiles", c: "Le télégraphe", d: "La boussole" }, rep: "b", exp: "Johannes Gutenberg a mis au point l'imprimerie à caractères mobiles vers 1450." },
            { q: "Quel empire antique avait pour capitale Rome ?", options: { a: "L'Empire grec", b: "L'Empire romain", c: "L'Empire perse", d: "L'Empire ottoman" }, rep: "b", exp: "L'Empire romain a rayonné autour de la Méditerranée." },

            // Géographie du Burkina Faso et de l'Afrique
            { q: "Quelle est la superficie approximative du Burkina Faso ?", options: { a: "145 000 km²", b: "274 200 km²", c: "520 000 km²", d: "1 240 000 km²" }, rep: "b", exp: "Le Burkina Faso couvre environ 274 200 km²." },
            { q: "Combien de pays partagent une frontière avec le Burkina Faso ?", options: { a: "4", b: "5", c: "6", d: "7" }, rep: "c", exp: "Il est bordé par 6 pays : Mali, Niger, Bénin, Togo, Ghana et Côte d'Ivoire." },
            { q: "Quel est l'inconvénient géographique majeur du Burkina Faso ?", options: { a: "Son insularité", b: "Son enclavement (absence d'accès direct à la mer)", c: "Son relief alpin", d: "Ses volcans actifs" }, rep: "b", exp: "Le Burkina Faso est un pays enclavé d'Afrique de l'Ouest." },
            { q: "Quel est le plus long fleuve prenant sa source au Burkina Faso ?", options: { a: "Le Mouhoun", b: "Le Nil", c: "Le Congo", d: "Le Zambèze" }, rep: "a", exp: "Le Mouhoun (ancienne Volta Noire) est le principal fleuve traversant l'ouest du pays." },
            { q: "Dans quelle région se trouvent les célèbres cascades de Karfiguéla ?", options: { a: "Sahel", b: "Cascades (région des Tannounyan)", c: "Centre-Est", d: "Nord" }, rep: "b", exp: "Les cascades de Karfiguéla se situent près de Banfora." },
            { q: "Quelle ville est la capitale du Niger, voisin oriental du Burkina Faso ?", options: { a: "Bamako", b: "Niamey", c: "Lomé", d: "Cotonou" }, rep: "b", exp: "Niamey est la capitale du Niger." },
            { q: "Quelle ville est la capitale du Ghana ?", options: { a: "Accra", b: "Kumasi", c: "Lagos", d: "Dakar" }, rep: "a", exp: "Accra est la capitale politique du Ghana." },
            { q: "Quel est le plus long fleuve d'Afrique ?", options: { a: "Le Congo", b: "Le Nil", c: "Le Niger", d: "Le Sénégal" }, rep: "b", exp: "Le Nil mesure environ 6 650 km." },
            { q: "Quel est le plus vaste désert chaud du monde ?", options: { a: "Le Kalahari", b: "Le Sahara", c: "Le Namib", d: "Le Gobi" }, rep: "b", exp: "Le Sahara s'étend au nord de l'Afrique." },
            { q: "Quel est le point culminant du continent africain ?", options: { a: "Le mont Kenya", b: "Le Kilimandjaro", c: "Le mont Cameroun", d: "Le Ténakourou" }, rep: "b", exp: "Le Kilimandjaro en Tanzanie culmine à 5 895 m." },
            { q: "Quel océan borde la côte ouest de l'Afrique ?", options: { a: "L'océan Indien", b: "L'océan Atlantique", c: "L'océan Pacifique", d: "L'océan Arctique" }, rep: "b", exp: "L'océan Atlantique borde toute la façade occidentale africaine." },
            { q: "Quel lac est le plus grand d'Afrique en superficie ?", options: { a: "Le lac Victoria", b: "Le lac Tchad", c: "Le lac Tanganyika", d: "Le lac Malawi" }, rep: "a", exp: "Le lac Victoria est le plus vaste lac africain." },
            { q: "Dans quel pays se trouve la capitale Abidjan (capitale économique) ?", options: { a: "Le Bénin", b: "La Côte d'Ivoire", c: "Le Togo", d: "Le Mali" }, rep: "b", exp: "Abidjan est la capitale économique de la Côte d'Ivoire (Yamoussoukro est la capitale politique)." },
            { q: "Quelle est la capitale du Togo ?", options: { a: "Lomé", b: "Cotonou", c: "Conakry", d: "Ouagadougou" }, rep: "a", exp: "Lomé est la capitale du Togo." },
            { q: "Quelle est la capitale du Bénin ?", options: { a: "Porto-Novo", b: "Abuja", c: "Kigali", d: "Yaoundé" }, rep: "a", exp: "Porto-Novo est la capitale politique du Bénin (Cotonou étant la capitale économique)." },

            // Géographie mondiale
            { q: "Quel est le plus grand continent du monde par sa superficie ?", options: { a: "L'Afrique", b: "L'Asie", c: "L'Amérique", d: "L'Europe" }, rep: "b", exp: "L'Asie est le plus vaste continent de la planète." },
            { q: "Quel est le plus grand océan du monde ?", options: { a: "L'océan Atlantique", b: "L'océan Pacifique", c: "L'océan Indien", d: "L'océan Arctique" }, rep: "b", exp: "L'océan Pacifique couvre environ un tiers de la surface terrestre." },
            { q: "Quelle ligne imaginaire sépare l'hémisphère Nord et l'hémisphère Sud ?", options: { a: "Le méridien de Greenwich", b: "L'équateur", c: "Le tropique du Cancer", d: "Le cercle polaire" }, rep: "b", exp: "L'équateur est à 0° de latitude." },
            { q: "Quelle ligne imaginaire sert de référence pour la longitude 0° ?", options: { a: "L'équateur", b: "Le méridien de Greenwich", c: "Le tropique du Capricorne", d: "La ligne de changement de date" }, rep: "b", exp: "Le méridien de Greenwich définit la longitude 0° et l'heure GMT/UTC." },
            { q: "Quelle est la plus haute chaîne de montagnes du monde ?", options: { a: "Les Alpes", b: "L'Himalaya", c: "Les Andes", d: "Les Rocheuses" }, rep: "b", exp: "L'Himalaya abrite l'Everest (8 848 m)." },
            { q: "Quel canal relie la mer Méditerranée à la mer Rouge ?", options: { a: "Le canal de Panama", b: "Le canal de Suez", c: "Le détroit de Gibraltar", d: "Le détroit de Béring" }, rep: "b", exp: "Le canal de Suez est situé en Égypte." },
            { q: "Quel fleuve traverse la forêt amazonienne en Amérique du Sud ?", options: { a: "Le Mississippi", b: "L'Amazone", c: "Le Danube", d: "Le Mékong" }, rep: "b", exp: "L'Amazone est le fleuve au plus fort débit du monde." },
            { q: "Quel phénomène désigne la hausse durable des températures moyennes sur Terre ?", options: { a: "Le réchauffement climatique", b: "L'érosion éolienne", c: "La marée haute", d: "La tectonique des plaques" }, rep: "a", exp: "Le réchauffement climatique est principalement accentué par les gaz à effet de serre." },
            { q: "Quel type de ressource est l'énergie solaire ?", options: { a: "Énergie fossile", b: "Énergie renouvelable", c: "Énergie nucléaire", d: "Énergie non renouvelable" }, rep: "b", exp: "Le soleil est une source d'énergie renouvelable inépuisable à l'échelle humaine." },
            { q: "Quelle est la capitale du Japon ?", options: { a: "Pékin", b: "Séoul", c: "Tokyo", d: "Bangkok" }, rep: "c", exp: "Tokyo est la capitale du Japon." }
        ],
        "Math": [// Arithmétique et calcul numérique
            { q: "Calculez : 15 + 6 × 4", options: { a: "84", b: "39", c: "45", d: "64" }, rep: "b", exp: "Priorité à la multiplication : 6 × 4 = 24, puis 15 + 24 = 39." },
            { q: "Calculez : (12 - 4) × (3 + 2)", options: { a: "26", b: "40", c: "34", d: "13" }, rep: "b", exp: "8 × 5 = 40." },
            { q: "Quel est le PGCD de 24 et 36 ?", options: { a: "6", b: "12", c: "18", d: "24" }, rep: "b", exp: "Les diviseurs communs les plus grands de 24 et 36 est 12." },
            { q: "Quel est le PPCM de 6 et 8 ?", options: { a: "12", b: "18", c: "24", d: "48" }, rep: "c", exp: "Le plus petit multiple commun à 6 et 8 est 24." },
            { q: "Simplifiez la fraction 45 / 60 :", options: { a: "3 / 5", b: "3 / 4", c: "9 / 10", d: "5 / 6" }, rep: "b", exp: "On divise numérateur et dénominateur par 15 : 3/4." },
            { q: "Calculez : 3/4 + 1/2", options: { a: "4/6", b: "5/4", c: "1/2", d: "7/4" }, rep: "b", exp: "3/4 + 2/4 = 5/4." },
            { q: "Calculez : 2³ × 2²", options: { a: "2⁵", b: "2⁶", c: "4⁵", d: "2¹" }, rep: "a", exp: "a^m × a^n = a^(m+n) = 2⁵ = 32." },
            { q: "Quelle est la racine carrée de 144 ?", options: { a: "11", b: "12", c: "14", d: "16" }, rep: "b", exp: "12² = 144." },
            { q: "Quel est le plus petit nombre premier ?", options: { a: "0", b: "1", c: "2", d: "3" }, rep: "c", exp: "2 est le seul nombre premier pair." },
            { q: "Combien vaut (-3)² ?", options: { a: "-9", b: "9", c: "-6", d: "6" }, rep: "b", exp: "Le carré d'un réel négatif est positif : (-3)×(-3) = 9." },

            // Pourcentages, proportionnalité et suites
            { q: "Calculez 15 % de 200 :", options: { a: "20", b: "25", c: "30", d: "35" }, rep: "c", exp: "0,15 × 200 = 30." },
            { q: "Un prix passe de 400 F à 500 F. Quel est le pourcentage d'augmentation ?", options: { a: "20 %", b: "25 %", c: "10 %", d: "100 %" }, rep: "b", exp: "(500 - 400) / 400 = 100 / 400 = 25 %." },
            { q: "Un article à 8 000 F subit une remise de 25 %. Quel est son prix final ?", options: { a: "2 000 F", b: "6 000 F", c: "6 500 F", d: "7 750 F" }, rep: "b", exp: "8 000 × (1 - 0,25) = 6 000 F." },
            { q: "Quelle est la moyenne de 10, 14, 16 et 20 ?", options: { a: "14", b: "15", c: "16", d: "12" }, rep: "b", exp: "(10 + 14 + 16 + 20) / 4 = 60 / 4 = 15." },
            { q: "Quelle est la médiane de la série ordonnée : 4, 7, 9, 12, 18 ?", options: { a: "7", b: "9", c: "10", d: "12" }, rep: "b", exp: "Valeur centrale de 5 termes : 9." },
            { q: "Résolvez : 3x + 5 = 20", options: { a: "x = 3", b: "x = 5", c: "x = 7", d: "x = 25/3" }, rep: "b", exp: "3x = 15 donc x = 5." },
            { q: "Résolvez : 2(x - 3) = 10", options: { a: "x = 5", b: "x = 8", c: "x = 2", d: "x = 13" }, rep: "b", exp: "x - 3 = 5 donc x = 8." },
            { q: "Développez : (x + 3)²", options: { a: "x² + 9", b: "x² + 6x + 9", c: "x² + 3x + 9", d: "2x + 6" }, rep: "b", exp: "(a + b)² = a² + 2ab + b²." },
            { q: "Factorisez : x² - 16", options: { a: "(x - 4)²", b: "(x - 4)(x + 4)", c: "(x - 8)(x + 2)", d: "x(x - 16)" }, rep: "b", exp: "Identité remarquable a² - b² = (a - b)(a + b)." },
            { q: "Quel est l'ensemble des solutions de 2x - 4 > 6 ?", options: { a: "x > 1", b: "x > 5", c: "x < 5", d: "x ≥ 10" }, rep: "b", exp: "2x > 10 donc x > 5." },

            // Fonctions et équations
            { q: "Soit f(x) = 2x + 3. Quelle est l'image de 4 ?", options: { a: "8", b: "11", c: "14", d: "9" }, rep: "b", exp: "f(4) = 2×4 + 3 = 11." },
            { q: "Soit f(x) = x². Quel est l'antécédent positif de 49 ?", options: { a: "7", b: "-7", c: "98", d: "24,5" }, rep: "a", exp: "7² = 49." },
            { q: "Quel est le coefficient directeur de la droite d'équation y = -3x + 2 ?", options: { a: "2", b: "-3", c: "3", d: "-2" }, rep: "b", exp: "Dans y = ax + b, a est le coefficient directeur." },
            { q: "Quelle est l'ordonnée à l'origine de y = 5x - 7 ?", options: { a: "5", b: "-7", c: "7", d: "5/7" }, rep: "b", exp: "Valeur de y pour x = 0 : -7." },
            { q: "Quelle est la dérivée de f(x) = x³ ?", options: { a: "x²", b: "3x²", c: "3x³", d: "x⁴/4" }, rep: "b", exp: "(x^n)' = n x^(n-1)." },
            { q: "Quelle est la dérivée de f(x) = ln(x) pour x > 0 ?", options: { a: "e^x", b: "1/x", c: "-1/x²", d: "x" }, rep: "b", exp: "(ln x)' = 1/x." },
            { q: "Quelle est la dérivée de f(x) = e^x ?", options: { a: "x e^(x-1)", b: "e^x", c: "1/e^x", d: "ln(x)" }, rep: "b", exp: "La fonction exponentielle est sa propre dérivée." },
            { q: "Calculez ln(e³) :", options: { a: "e", b: "3", c: "1/3", d: "0" }, rep: "b", exp: "ln(e^a) = a." },
            { q: "Quelle est la limite de 1/x quand x tend vers +∞ ?", options: { a: "+∞", b: "0", c: "1", d: "-∞" }, rep: "b", exp: "1/x se rapproche de 0 lorsque x croît indéfiniment." },
            { q: "Quel est le discriminant Δ de x² - 5x + 6 = 0 ?", options: { a: "1", b: "-1", c: "49", d: "25" }, rep: "a", exp: "Δ = b² - 4ac = 25 - 24 = 1." },

            // Géométrie plane et dans l'espace
            { q: "Quelle est l'aire d'un rectangle de longueur 8 cm et de largeur 5 cm ?", options: { a: "26 cm²", b: "40 cm²", c: "13 cm²", d: "80 cm²" }, rep: "b", exp: "A = L × l = 8 × 5 = 40 cm²." },
            { q: "Quel est le périmètre d'un carré de côté 6 cm ?", options: { a: "12 cm", b: "24 cm", c: "36 cm", d: "18 cm" }, rep: "b", exp: "P = 4 × c = 24 cm." },
            { q: "Quelle est l'aire d'un triangle de base 10 cm et de hauteur 6 cm ?", options: { a: "60 cm²", b: "30 cm²", c: "16 cm²", d: "20 cm²" }, rep: "b", exp: "A = (base × hauteur) / 2 = 30 cm²." },
            { q: "Dans un triangle rectangle, si les côtés de l'angle droit valent 3 et 4, quelle est l'hypoténuse ?", options: { a: "5", b: "6", c: "7", d: "12" }, rep: "a", exp: "Théorème de Pythagore : √(3² + 4²) = √25 = 5." },
            { q: "Quelle est la somme des angles intérieurs d'un triangle ?", options: { a: "90°", b: "180°", c: "270°", d: "360°" }, rep: "b", exp: "Dans la géométrie euclidienne, la somme vaut 180°." },
            { q: "Quelle est la formule de l'aire d'un disque de rayon R ?", options: { a: "2πR", b: "πR²", c: "πD", d: "4/3 πR³" }, rep: "b", exp: "A = πR² (le périmètre vaut 2πR)." },
            { q: "Quel est le volume d'un cube d'arête 3 cm ?", options: { a: "9 cm³", b: "27 cm³", c: "18 cm³", d: "12 cm³" }, rep: "b", exp: "V = a³ = 3³ = 27 cm³." },
            { q: "Quel est le volume d'un cylindre de base A et de hauteur h ?", options: { a: "A + h", b: "A × h", c: "(A × h)/3", d: "2 A h" }, rep: "b", exp: "V = Aire de base × hauteur." },
            { q: "Combien de diagonales possède un carré ?", options: { a: "1", b: "2", c: "3", d: "4" }, rep: "b", exp: "Un quadrilatère convexe a 2 diagonales." },
            { q: "Deux droites perpendiculaires à une même troisième droite sont :", options: { a: "Sécantes en un point", b: "Parallèles entre elles", c: "Confondues", d: "Gauches" }, rep: "b", exp: "Propriété classique du plan." },

            // Trigonométrie, suites et probabilités
            { q: "Dans un triangle rectangle, cos(60°) vaut :", options: { a: "0", b: "0,5", c: "√2/2", d: "1" }, rep: "b", exp: "cos(60°) = 1/2 = 0,5." },
            { q: "Dans un triangle rectangle, sin(30°) vaut :", options: { a: "0,5", b: "√3/2", c: "1", d: "0" }, rep: "a", exp: "sin(30°) = 1/2 = 0,5." },
            { q: "Quelle relation est vraie pour tout angle θ ?", options: { a: "cos(θ) + sin(θ) = 1", b: "cos²(θ) + sin²(θ) = 1", c: "tan(θ) = cos(θ)/sin(θ)", d: "sin(2θ) = 2 sin(θ)" }, rep: "b", exp: "Identité trigonométrique fondamentale." },
            { q: "Quelle est la probabilité d'obtenir un nombre pair au lancer d'un dé équilibré à 6 faces ?", options: { a: "1/6", b: "1/2", c: "1/3", d: "2/3" }, rep: "b", exp: "3 issues favorables (2, 4, 6) sur 6 : 3/6 = 1/2." },
            { q: "Une probabilité p vérifie toujours :", options: { a: "p > 1", b: "0 ≤ p ≤ 1", c: "-1 ≤ p ≤ 1", d: "p ≥ 0" }, rep: "b", exp: "Une probabilité est comprise entre 0 et 1." },
            { q: "Combien vaut 5! (factorielle 5) ?", options: { a: "25", b: "120", c: "60", d: "720" }, rep: "b", exp: "5! = 5 × 4 × 3 × 2 × 1 = 120." },
            { q: "Suite arithmétique de premier terme u0 = 2 et de raison r = 5. Combien vaut u4 ?", options: { a: "17", b: "22", c: "27", d: "12" }, rep: "b", exp: "u4 = u0 + 4r = 2 + 20 = 22." },
            { q: "Suite géométrique de premier terme u0 = 3 et de raison q = 2. Combien vaut u3 ?", options: { a: "12", b: "24", c: "18", d: "9" }, rep: "b", exp: "u3 = u0 × q³ = 3 × 8 = 24." },
            { q: "Convertissez 1,5 heure en minutes :", options: { a: "75 min", b: "90 min", c: "150 min", d: "80 min" }, rep: "b", exp: "1,5 × 60 = 90 minutes." },
            { q: "Quel est le résultat de (2/3) × (9/4) ?", options: { a: "18/12", b: "3/2", c: "11/7", d: "6/12" }, rep: "b", exp: "(2×9)/(3×4) = 18/12 = 3/2." }],
        "Physique-Chimie": [  // Mécanique et Grandeurs physiques
            { q: "Quelle est l'unité de la force dans le Système international (SI) ?", options: { a: "Le joule (J)", b: "Le newton (N)", c: "Le watt (W)", d: "Le pascal (Pa)" }, rep: "b", exp: "La force se mesure en newton (N)." },
            { q: "Quelle est la formule reliant le poids P, la masse m et l'intensité de pesanteur g ?", options: { a: "P = m / g", b: "P = m × g", c: "P = g / m", d: "P = m + g" }, rep: "b", exp: "P = m × g (P en N, m en kg, g en N/kg)." },
            { q: "Quelle est l'unité SI de la masse ?", options: { a: "Le gramme (g)", b: "Le kilogramme (kg)", c: "Le litre (L)", d: "Le newton (N)" }, rep: "b", exp: "Dans le SI, l'unité de masse est le kilogramme." },
            { q: "Quelle relation donne la vitesse moyenne v d'un mobile ?", options: { a: "v = d × t", b: "v = d / t", c: "v = t / d", d: "v = d + t" }, rep: "b", exp: "La vitesse est le quotient de la distance parcourue d par la durée t." },
            { q: "Convertissez 36 km/h en m/s :", options: { a: "5 m/s", b: "10 m/s", c: "12 m/s", d: "36 m/s" }, rep: "b", exp: "On divise par 3,6 : 36 / 3,6 = 10 m/s." },
            { q: "Quelle est l'unité SI du travail d'une force et de l'énergie ?", options: { a: "Le watt (W)", b: "Le joule (J)", c: "Le volt (V)", d: "L'ohm (Ω)" }, rep: "b", exp: "Toute énergie (cinétique, potentielle, travail) s'exprime en joules." },
            { q: "Quelle est la formule de l'énergie cinétique d'un corps ?", options: { a: "Ec = m × v", b: "Ec = ½ × m × v²", c: "Ec = m × g × h", d: "Ec = F / S" }, rep: "b", exp: "Ec = ½ m v² (m en kg, v en m/s)." },
            { q: "Quelle est l'unité SI de la puissance ?", options: { a: "Le joule (J)", b: "Le watt (W)", c: "Le newton (N)", d: "L'ampère (A)" }, rep: "b", exp: "1 watt = 1 joule par seconde (P = E / t)." },
            { q: "Quelle est l'unité SI de la pression ?", options: { a: "Le pascal (Pa)", b: "Le watt (W)", c: "Le hertz (Hz)", d: "Le joule (J)" }, rep: "a", exp: "La pression est P = F / S, exprimée en pascals (N/m²)." },
            { q: "Quel est l'énoncé du principe d'inertie (1re loi de Newton) ?", options: { a: "F = m × a", b: "Un corps soumis à des forces qui se compensent est immobile ou en mouvement rectiligne uniforme", c: "Toute action a une réaction", d: "Le poids est constant partout" }, rep: "b", exp: "Si la somme des forces est nulle, le vecteur vitesse reste constant." },

            // Électricité et Magnétisme
            { q: "Quelle est l'unité de l'intensité du courant électrique ?", options: { a: "Le volt (V)", b: "L'ampère (A)", c: "L'ohm (Ω)", d: "Le watt (W)" }, rep: "b", exp: "L'intensité se mesure en ampères avec un ampèremètre branché en série." },
            { q: "Quelle est l'unité de la tension électrique ?", options: { a: "Le volt (V)", b: "L'ampère (A)", c: "Le joule (J)", d: "Le tesla (T)" }, rep: "a", exp: "La tension se mesure en volts avec un voltmètre branché en dérivation." },
            { q: "Quelle relation traduit la loi d'Ohm pour un conducteur ohmique ?", options: { a: "U = R / I", b: "U = R × I", c: "I = R × U", d: "R = U × I" }, rep: "b", exp: "U (V) = R (Ω) × I (A)." },
            { q: "Quelle est l'unité de la résistance électrique ?", options: { a: "Le watt (W)", b: "L'ohm (Ω)", c: "Le coulomb (C)", d: "Le farad (F)" }, rep: "b", exp: "La résistance se mesure en ohms (Ω)." },
            { q: "Quelle formule donne la puissance électrique P en courant continu ?", options: { a: "P = U / I", b: "P = U × I", c: "P = R / I", d: "P = U + I" }, rep: "b", exp: "P (W) = U (V) × I (A)." },
            { q: "Comment branche-t-on un ampèremètre dans un circuit ?", options: { a: "En série", b: "En dérivation (parallèle)", c: "À côté du circuit", d: "Sans fils" }, rep: "a", exp: "Le courant doit traverser l'ampèremètre, donc il est branché en série." },
            { q: "Comment calcule-t-on la résistance équivalente de deux résistances R1 et R2 en série ?", options: { a: "Req = R1 + R2", b: "Req = (R1 × R2) / (R1 + R2)", c: "Req = R1 - R2", d: "Req = R1 × R2" }, rep: "a", exp: "En série, les résistances s'additionnent." },
            { q: "Dans un circuit en série, quelle grandeur reste la même partout ?", options: { a: "L'intensité du courant", b: "La résistance", c: "La puissance", d: "La couleur des fils" }, rep: "a", exp: "C'est la loi d'unicité de l'intensité." },
            { q: "Quelle est la valeur de la résistance équivalente à deux résistances de 10 Ω en parallèle ?", options: { a: "20 Ω", b: "10 Ω", c: "5 Ω", d: "2 Ω" }, rep: "c", exp: "Req = (10 × 10) / (10 + 10) = 100 / 20 = 5 Ω." },
            { q: "Quelle est l'unité SI de la charge électrique ?", options: { a: "Le coulomb (C)", b: "Le volt (V)", c: "Le henry (H)", d: "Le pascal (Pa)" }, rep: "a", exp: "La charge électrique q = I × t s'exprime en coulombs." },

            // Optique, Ondes et Thermodynamique
            { q: "Quelle est la vitesse approximative de la lumière dans le vide ?", options: { a: "340 m/s", b: "3 × 10⁸ m/s", c: "3 × 10⁵ m/s", d: "1 500 m/s" }, rep: "b", exp: "c ≈ 300 000 km/s = 3 × 10⁸ m/s." },
            { q: "Quelle est l'unité SI de la fréquence ?", options: { a: "La seconde (s)", b: "Le hertz (Hz)", c: "Le mètre (m)", d: "Le décibel (dB)" }, rep: "b", exp: "f = 1 / T, en hertz (Hz)." },
            { q: "Quelle est la relation entre la période T et la fréquence f ?", options: { a: "f = T²", b: "f = 1 / T", c: "f = T + 1", d: "f = 2 × T" }, rep: "b", exp: "La fréquence est l'inverse de la période." },
            { q: "Dans quel milieu le son ne peut-il PAS se propager ?", options: { a: "L'air", b: "L'eau", c: "Le vide", d: "L'acier" }, rep: "c", exp: "Le son est une onde mécanique qui nécessite un milieu matériel." },
            { q: "Quel est l'unité SI de la température thermodynamique ?", options: { a: "Le degré Celsius (°C)", b: "Le kelvin (K)", c: "Le joule (J)", d: "Le watt (W)" }, rep: "b", exp: "Le kelvin est l'unité SI ; T(K) = θ(°C) + 273,15." },
            { q: "Quel instrument mesure la température ?", options: { a: "Le baromètre", b: "Le thermomètre", c: "Le dynamomètre", d: "Le luxmètre" }, rep: "b", exp: "Le thermomètre mesure la température ; le dynamomètre mesure une force." },
            { q: "Quelle est la température d'ébullition de l'eau pure à pression atmosphérique normale ?", options: { a: "0 °C", b: "50 °C", c: "100 °C", d: "200 °C" }, rep: "c", exp: "L'eau bout à 100 °C et gèle à 0 °C sous 1 atm." },
            { q: "Comment appelle-t-on le passage de l'état solide à l'état liquide ?", options: { a: "La fusion", b: "La solidification", c: "La condensation", d: "La vaporisation" }, rep: "a", exp: "Exemple : la glace qui fond devient de l'eau liquide." },
            { q: "Une lentille qui fait converger les rayons lumineux est une lentille :", options: { a: "Convergente", b: "Divergente", c: "Opaque", d: "Plane" }, rep: "a", exp: "Une lentille convergente est plus épaisse au centre qu'aux bords." },
            { q: "Quelle grandeur mesure le dynamomètre ?", options: { a: "La masse", b: "Une force (ou le poids)", c: "Le volume", d: "La tension" }, rep: "b", exp: "La balance mesure la masse ; le dynamomètre mesure la force en newtons." },

            // Chimie : Atomes, Molécules, Réactions
            { q: "Quelles sont les trois particules principales constituant un atome ?", options: { a: "Protons, neutrons, électrons", b: "Ions, molécules, sels", c: "Photons, quartz, gaz", d: "Acides, bases, eau" }, rep: "a", exp: "Le noyau contient protons (+) et neutrons ; les électrons (-) gravitent autour." },
            { q: "Quelle est la charge électrique d'un électron ?", options: { a: "Positive", b: "Négative", c: "Nulle", d: "Variable" }, rep: "b", exp: "Un atome est globalement neutre car il a autant de protons que d'électrons." },
            { q: "Que représente le numéro atomique Z d'un élément ?", options: { a: "Le nombre de neutrons", b: "Le nombre de protons", c: "La masse molaire", d: "Le volume" }, rep: "b", exp: "Z identifie l'élément chimique dans le tableau périodique." },
            { q: "Quelle est la formule chimique de l'eau ?", options: { a: "CO₂", b: "H₂O", c: "NaCl", d: "O₂" }, rep: "b", exp: "Une molécule d'eau comprend 2 atomes d'hydrogène et 1 d'oxygène." },
            { q: "Quelle est la formule chimique du dioxyde de carbone ?", options: { a: "CO", b: "CO₂", c: "H₂O₂", d: "CH₄" }, rep: "b", exp: "Le dioxyde de carbone est composé d'1 carbone et 2 oxygènes." },
            { q: "Quel est le symbole chimique du fer ?", options: { a: "F", b: "Fe", c: "Fr", d: "Fl" }, rep: "b", exp: "Fe vient du latin ferrum." },
            { q: "Quel est le symbole chimique de l'or ?", options: { a: "Or", b: "Ag", c: "Au", d: "Cu" }, rep: "c", exp: "Au vient du latin aurum (Ag est l'argent, Cu le cuivre)." },
            { q: "Quelle est l'unité SI de la quantité de matière ?", options: { a: "Le gramme", b: "La mole (mol)", c: "Le litre", d: "Le kilogramme" }, rep: "b", exp: "1 mole contient NA ≈ 6,02 × 10²³ entités." },
            { q: "Quelle formule relie la quantité de matière n, la masse m et la masse molaire M ?", options: { a: "n = m × M", b: "n = m / M", c: "n = M / m", d: "n = m + M" }, rep: "b", exp: "n (mol) = m (g) / M (g/mol)." },
            { q: "Quelle est la formule de la concentration molaire C d'un soluté ?", options: { a: "C = n × V", b: "C = n / V", c: "C = V / n", d: "C = m × V" }, rep: "b", exp: "C (mol/L) = n (mol) / V (L)." },

            // Acides, bases, pH et transformations
            { q: "Une solution aqueuse est acide si son pH (à 25 °C) est :", options: { a: "Supérieur à 7", b: "Égal à 7", c: "Inférieur à 7", d: "Égal à 14" }, rep: "c", exp: "pH < 7 : acide ; pH = 7 : neutre ; pH > 7 : basique." },
            { q: "Quel est le pH de l'eau pure à 25 °C ?", options: { a: "0", b: "5", c: "7", d: "14" }, rep: "c", exp: "L'eau pure est neutre (pH = 7)." },
            { q: "Que se passe-t-il lors d'une réaction chimique selon Lavoisier ?", options: { a: "La masse augmente toujours", b: "La masse totale se conserve", c: "Les atomes disparaissent", d: "La masse diminue toujours" }, rep: "b", exp: "« Rien ne se perd, rien ne se crée, tout se transforme. »" },
            { q: "Quel gaz trouble l'eau de chaux ?", options: { a: "Le dioxygène (O₂)", b: "Le dioxyde de carbone (CO₂)", c: "Le dihydrogène (H₂)", d: "Le diazote (N₂)" }, rep: "b", exp: "C'est le test caractéristique d'identification du CO₂." },
            { q: "Quel gaz ravive une bûchette presque éteinte (incandescente) ?", options: { a: "Le dioxygène (O₂)", b: "Le dioxyde de carbone (CO₂)", c: "L'hélium (He)", d: "Le méthane (CH₄)" }, rep: "a", exp: "Le dioxygène est un comburant." },
            { q: "Quel gaz produit une légère détonation (« pop ») à l'approche d'une flamme ?", options: { a: "Le dihydrogène (H₂)", b: "Le dioxyde de carbone (CO₂)", c: "Le diazote (N₂)", d: "La vapeur d'eau" }, rep: "a", exp: "C'est le test de reconnaissance du dihydrogène." },
            { q: "La dissolution du sel de table (NaCl) dans l'eau est une transformation :", options: { a: "Physique", b: "Nucléaire", c: "Magmatique", d: "Impossible" }, rep: "a", exp: "On peut récupérer le sel par évaporation de l'eau." },
            { q: "Quel est le gaz le plus abondant dans l'air atmosphérique ?", options: { a: "Le dioxygène (~21 %)", b: "Le diazote (~78 %)", c: "Le dioxyde de carbone (~1 %)", d: "L'hydrogène" }, rep: "b", exp: "L'air sec contient environ 78 % de N₂ et 21 % de O₂." },
            { q: "Quelle est la formule de la masse volumique ρ ?", options: { a: "ρ = m × V", b: "ρ = m / V", c: "ρ = V / m", d: "ρ = m + V" }, rep: "b", exp: "La masse volumique s'exprime souvent en kg/m³ ou g/cm³." },
            { q: "Quelle réaction chimique libère de la chaleur vers l'extérieur ?", options: { a: "Exothermique", b: "Endothermique", c: "Athermique", d: "Isotherme" }, rep: "a", exp: "Les combustions sont des réactions exothermiques." }
        ],
        "SVT": [// Biologie cellulaire et génétique
            { q: "Quelle est l'unité structurale et fonctionnelle de base de tout être vivant ?", options: { a: "L'organe", b: "La cellule", c: "Le tissu", d: "L'atome" }, rep: "b", exp: "La cellule est la plus petite unité vivante capable d'assurer ses fonctions vitales." },
            { q: "Quel organite cellulaire est surnommé la « centrale énergétique » de la cellule ?", options: { a: "Le noyau", b: "La mitochondrie", c: "Le ribosome", d: "La vacuole" }, rep: "b", exp: "La mitochondrie produit l'ATP lors de la respiration cellulaire." },
            { q: "Quelle molécule porte l'information génétique dans le noyau des cellules eucaryotes ?", options: { a: "L'amidon", b: "L'ADN", c: "L'insuline", d: "Le cholestérol" }, rep: "b", exp: "L'ADN (acide désoxyribonucléique) contient les gènes." },
            { q: "Combien de chromosomes possède normalement une cellule somatique humaine ?", options: { a: "23", b: "44", c: "46", d: "48" }, rep: "c", exp: "L'être humain possède 23 paires de chromosomes, soit 46 au total." },
            { q: "Quelle division cellulaire produit deux cellules filles identiques à la cellule mère ?", options: { a: "La méiose", b: "La mitose", c: "La fécondation", d: "La mutation" }, rep: "b", exp: "La mitose assure la croissance et le renouvellement cellulaire en conservant le nombre de chromosomes." },
            { q: "Quel organite présent chez les végétaux permet la photosynthèse ?", options: { a: "Le chloroplaste", b: "Le lysosome", c: "Le centriole", d: "L'appareil de Golgi" }, rep: "a", exp: "Le chloroplaste contient la chlorophylle qui capte l'énergie lumineuse." },
            { q: "Quelle paroi rigide entoure la membrane plasmique des cellules végétales ?", options: { a: "La paroi pectocellulosique", b: "La paroi osseuse", c: "La cuticule animale", d: "Le cytoplasme" }, rep: "a", exp: "La paroi pectocellulosique donne leur rigidité et leur forme aux cellules végétales." },
            { q: "Quelle base azotée est complémentaire de l'adénine (A) dans l'ADN ?", options: { a: "La cytosine (C)", b: "La guanine (G)", c: "La thymine (T)", d: "L'uracile (U)" }, rep: "c", exp: "Dans l'ADN, A s'apparie avec T et C s'apparie avec G." },
            { q: "Quel type de division cellulaire forme les gamètes (spermatozoïdes et ovules) ?", options: { a: "La mitose", b: "La méiose", c: "La scissiparité", d: "La phagocytose" }, rep: "b", exp: "La méiose divise par deux le nombre de chromosomes (de 2n à n)." },
            { q: "Que signifie un allèle « récessif » ?", options: { a: "Il s'exprime toujours", b: "Il ne s'exprime qu'en absence de l'allèle dominant", c: "Il détruit l'ADN", d: "Il n'est jamais transmis" }, rep: "b", exp: "Un allèle récessif s'exprime à l'état homozygote (deux exemplaires identiques)." },

            // Corps humain : circulation, respiration, digestion
            { q: "Quel organe pompe le sang dans l'ensemble de l'organisme ?", options: { a: "Le poumon", b: "Le cœur", c: "Le foie", d: "Le rein" }, rep: "b", exp: "Le cœur est un muscle creux qui propulse le sang dans les vaisseaux." },
            { q: "Quels vaisseaux sanguins transportent le sang du cœur vers les organes ?", options: { a: "Les veines", b: "Les artères", c: "Les capillaires lymphatiques", d: "Les nerfs" }, rep: "b", exp: "Les artères partent du cœur vers les organes ; les veines ramènent le sang au cœur." },
            { q: "Quelle protéine des globules rouges transporte le dioxygène (O₂) ?", options: { a: "L'insuline", b: "L'hémoglobine", c: "La pepsine", d: "L'albumine" }, rep: "b", exp: "L'hémoglobine fixe l'O₂ au niveau des poumons et le libère dans les tissus." },
            { q: "Quel est le rôle principal des plaquettes sanguines ?", options: { a: "Transporter l'O₂", b: "Assurer la coagulation du sang", c: "Produire des anticorps", d: "Digérer les lipides" }, rep: "b", exp: "Les plaquettes (thrombocytes) interviennent pour arrêter les hémorragies." },
            { q: "Où se déroulent les échanges gazeux entre l'air et le sang dans les poumons ?", options: { a: "Dans la trachée", b: "Dans les alvéoles pulmonaires", c: "Dans le larynx", d: "Dans l'œsophage" }, rep: "b", exp: "Les alvéoles pulmonaires offrent une grande surface d'échange avec les capillaires." },
            { q: "Quel gaz est absorbé par le sang lors de l'inspiration ?", options: { a: "Le dioxyde de carbone", b: "Le dioxygène", c: "L'azote pur", d: "Le méthane" }, rep: "b", exp: "Le sang s'enrichit en O₂ et rejette le CO₂ dans les alvéoles." },
            { q: "Quel organe est le principal site d'absorption des nutriments issus de la digestion ?", options: { a: "L'estomac", b: "L'intestin grêle", c: "Le gros intestin", d: "Le pancréas" }, rep: "b", exp: "Les villosités de l'intestin grêle absorbent les nutriments vers le sang et la lymphe." },
            { q: "Quelle enzyme présente dans la salive commence la digestion de l'amidon ?", options: { a: "La lipase", b: "L'amylase salivaire", c: "La trypsine", d: "La lactase" }, rep: "b", exp: "L'amylase découpe l'amidon en sucres plus simples dès la bouche." },
            { q: "Quel organe produit la bile pour faciliter la digestion des graisses ?", options: { a: "Le foie", b: "La rate", c: "Le rein", d: "La vessie" }, rep: "a", exp: "La bile est sécrétée par le foie et stockée dans la vésicule biliaire." },
            { q: "Quelle hormone sécrétée par le pancréas fait baisser la glycémie ?", options: { a: "Le glucagon", b: "L'insuline", c: "L'adrénaline", d: "La testostérone" }, rep: "b", exp: "L'insuline est hypoglycémiante ; le glucagon est hyperglycémiant." },

            // Système nerveux, excrétion et immunité
            { q: "Quel est l'organe principal qui filtre le sang pour produire l'urine ?", options: { a: "Le foie", b: "Le rein", c: "Le pancréas", d: "L'estomac" }, rep: "b", exp: "Les reins éliminent l'urée et d'autres déchets azotés sous forme d'urine." },
            { q: "Quelle cellule spécialisée transmet l'influx nerveux ?", options: { a: "Le neurone", b: "L'hématie", c: "Le néphron", d: "Le leucocyte" }, rep: "a", exp: "Le neurone conduit les messages nerveux grâce à son axone et ses dendrites." },
            { q: "Comment appelle-t-on la zone de jonction entre deux neurones ?", options: { a: "Une synapse", b: "Un tendon", c: "Une alvéole", d: "Un cartilage" }, rep: "a", exp: "La transmission de l'influx d'un neurone à l'autre se fait via une synapse." },
            { q: "Quel type de globules blancs produit les anticorps ?", options: { a: "Les lymphocytes B", b: "Les hématies", c: "Les plaquettes", d: "Les ostéocytes" }, rep: "a", exp: "Les lymphocytes B se différencient en plasmocytes qui sécrètent les anticorps." },
            { q: "Qu'est-ce qu'un antigène ?", options: { a: "Un médicament antidouleur", b: "Une molécule reconnue comme étrangère déclenchant une réponse immunitaire", c: "Une vitamine", d: "Un muscle" }, rep: "b", exp: "Les antigènes sont reconnus par les anticorps et les récepteurs immunitaires." },
            { q: "Quel est le rôle principal d'un vaccin ?", options: { a: "Guérir immédiatement une infection aiguë", b: "Stimuler la mémoire immunitaire de façon préventive", c: "Détruire les globules rouges", d: "Remplacer les antibiotiques" }, rep: "b", exp: "La vaccination prépare le système immunitaire à reconnaître rapidement un pathogène." },
            { q: "Quel agent est responsable du paludisme (malaria) ?", options: { a: "Un virus", b: "Un parasite (Plasmodium)", c: "Une bactérie", d: "Un champignon" }, rep: "b", exp: "Le paludisme est causé par le parasite Plasmodium, transmis par l'anophèle femelle." },
            { q: "Quel moustique transmet le paludisme ?", options: { a: "L'anophèle femelle", b: "La mouche tsé-tsé", c: "Le pou", d: "La puce" }, rep: "a", exp: "Seule la femelle anophèle pique pour se nourrir de sang et transmet le parasite." },
            { q: "Contre quel type d'agent infectieux les antibiotiques sont-ils efficaces ?", options: { a: "Les virus", b: "Les bactéries", c: "Tous les parasites", d: "Les carences en fer" }, rep: "b", exp: "Les antibiotiques agissent sur les bactéries et n'ont aucun effet sur les virus." },
            { q: "Quel groupe sanguin est considéré comme « donneur universel » (système ABO) ?", options: { a: "AB", b: "A", c: "B", d: "O" }, rep: "d", exp: "Le groupe O (surtout O-) ne possède pas d'antigènes A ni B à la surface des globules rouges." },

            // Biologie végétale et écologie
            { q: "Quel gaz est absorbé par les plantes vertes lors de la photosynthèse ?", options: { a: "Le dioxygène (O₂)", b: "Le dioxyde de carbone (CO₂)", c: "Le diazote (N₂)", d: "Le dihydrogène (H₂)" }, rep: "b", exp: "Les plantes absorbent le CO₂ et l'eau, et rejettent de l'O₂ grâce à la lumière." },
            { q: "Par quelles petites ouvertures des feuilles se font les échanges gazeux ?", options: { a: "Les stomates", b: "Les racines", c: "Les étamines", d: "Les pétales" }, rep: "a", exp: "Les stomates régulent l'entrée du CO₂ et la sortie de l'O₂ et de la vapeur d'eau." },
            { q: "Quelle partie de la plante absorbe l'eau et les sels minéraux du sol ?", options: { a: "La tige", b: "Les poils absorbants des racines", c: "La fleur", d: "La graine" }, rep: "b", exp: "Les poils absorbants augmentent considérablement la surface d'absorption racinaire." },
            { q: "Comment appelle-t-on le transfert du pollen de l'étamine vers le pistil ?", options: { a: "La germination", b: "La pollinisation", c: "La transpiration", d: "La fermentation" }, rep: "b", exp: "La pollinisation permet la fécondation chez les plantes à fleurs." },
            { q: "Dans une chaîne alimentaire, quel rôle jouent les plantes vertes ?", options: { a: "Producteurs primaires", b: "Consommateurs secondaires", c: "Décomposeurs", d: "Parasites" }, rep: "a", exp: "Les végétaux chlorophylliens produisent de la matière organique à partir d'éléments minéraux." },
            { q: "Quel est le rôle des décomposeurs (bactéries, champignons) dans un écosystème ?", options: { a: "Produire de la lumière", b: "Recycler la matière organique morte en sels minéraux", c: "Empêcher la photosynthèse", d: "Consommer uniquement de l'oxygène" }, rep: "b", exp: "Ils assurent la minéralisation de la matière organique." },
            { q: "Qu'est-ce que la biodiversité ?", options: { a: "La quantité de pluie par an", b: "La diversité des êtres vivants et des écosystèmes", c: "Le nombre de volcans", d: "La vitesse du vent" }, rep: "b", exp: "Elle englobe la diversité génétique, spécifique et écosystémique." },
            { q: "Quelle couche atmosphérique protège les êtres vivants des rayons UV nocifs ?", options: { a: "La couche d'ozone", b: "La lithosphère", c: "L'hydrosphère", d: "La croûte océanique" }, rep: "a", exp: "L'ozone stratosphérique (O₃) absorbe une grande partie des rayons ultraviolets." },
            { q: "Quel phénomène traduit la transformation de l'eau liquide en vapeur d'eau ?", options: { a: "La condensation", b: "L'évaporation", c: "La solidification", d: "La sublimation" }, rep: "b", exp: "L'évaporation fait partie intégrante du cycle de l'eau." },
            { q: "Quelle énergie utilisent les organismes autotrophes photosynthétiques ?", options: { a: "L'énergie lumineuse", b: "L'énergie éolienne", c: "L'énergie mécanique", d: "L'énergie nucléaire" }, rep: "a", exp: "Ils convertissent l'énergie lumineuse en énergie chimique." },

            // Géologie et Sciences de la Terre
            { q: "Quelle est la couche la plus externe et solide de la Terre ?", options: { a: "Le noyau externe", b: "La croûte terrestre", c: "Le manteau inférieur", d: "Le noyau interne" }, rep: "b", exp: "La croûte (continentale ou océanique) constitue la surface solide du globe." },
            { q: "Quel type de roche se forme par refroidissement du magma ?", options: { a: "Roche sédimentaire", b: "Roche magmatique", c: "Roche métamorphique", d: "Roche organique" }, rep: "b", exp: "Le granite et le basalte sont des roches magmatiques." },
            { q: "Comment appelle-t-on une roche formée par l'accumulation de sédiments ?", options: { a: "Roche sédimentaire", b: "Roche volcanique", c: "Roche plutonique", d: "Roche liquide" }, rep: "a", exp: "Exemples : le calcaire, le grès, l'argile." },
            { q: "Quel appareil mesure les secousses sismiques ?", options: { a: "Le thermomètre", b: "Le sismographe", c: "Le baromètre", d: "L'anémomètre" }, rep: "b", exp: "Le sismographe enregistre les ondes sismiques." },
            { q: "Quelle échelle est couramment utilisée pour exprimer la magnitude d'un séisme ?", options: { a: "L'échelle de Richter", b: "L'échelle de pH", c: "L'échelle Celsius", d: "L'échelle de Beaufort" }, rep: "a", exp: "La magnitude traduit l'énergie libérée par le séisme." },
            { q: "Comment appelle-t-on les mouvements des grandes plaques de la lithosphère ?", options: { a: "La tectonique des plaques", b: "L'évapotranspiration", c: "La photosynthèse", d: "La sédimentation" }, rep: "a", exp: "Elle explique la dérive des continents, les séismes et le volcanisme." },
            { q: "Quel est l'état physique du noyau interne de la Terre (la graine) ?", options: { a: "Gazeux", b: "Liquide", c: "Solide", d: "Plastique" }, rep: "c", exp: "Malgré la très haute température, la pression immense maintient le noyau interne solide." },
            { q: "Comment appelle-t-on un reste ou une empreinte d'être vivant conservé dans une roche ?", options: { a: "Un fossile", b: "Un minéral", c: "Un cristal", d: "Un volcan" }, rep: "a", exp: "Les fossiles renseignent sur l'histoire de la vie et les milieux anciens." },
            { q: "Quel facteur naturel provoque l'érosion des sols ?", options: { a: "L'eau et le vent", b: "La lumière de la Lune", c: "Le magnétisme", d: "La gravité nulle" }, rep: "a", exp: "Le ruissellement et le vent dégradent et transportent les particules du sol." },
            { q: "Quelle vitamine est synthétisée par la peau sous l'action du soleil ?", options: { a: "La vitamine A", b: "La vitamine C", c: "La vitamine D", d: "La vitamine K" }, rep: "c", exp: "La vitamine D favorise l'absorption du calcium et la solidité des os." },
        ],
        "Français": [// Orthographe et accords
            { q: "Quelle est l'orthographe correcte ?", options: { a: "Ils ont résolus le problème", b: "Ils ont résolu le problème", c: "Ils ont résolus les problèmes", d: "Ils ont résolu la problème" }, rep: "b", exp: "Avec l'auxiliaire avoir, le participe passé ne s'accorde pas avec le sujet." },
            { q: "Complétez : « Les lettres que j'ai ___ sont arrivées. »", options: { a: "écrit", b: "écrits", c: "écrite", d: "écrites" }, rep: "d", exp: "COD « les lettres » (féminin pluriel) placé avant l'auxiliaire avoir." },
            { q: "Choisissez la forme correcte : « ___ qu'il pleuve, nous sortirons. »", options: { a: "Bien", b: "Quoi", c: "Quoique", d: "Quoi que" }, rep: "c", exp: "« Quoique » en un mot signifie « bien que »." },
            { q: "Complétez : « ___ de ces candidats sera retenu ? »", options: { a: "Quel", b: "Quelle", c: "Quels", d: "Quelles" }, rep: "a", exp: "« Quel » s'accorde avec « candidat » (masculin singulier)." },
            { q: "Quelle phrase est correctement accordée ?", options: { a: "Des pommes-de-terre", b: "Des pommes de terres", c: "Des pommes de terre", d: "Des pomme de terre" }, rep: "c", exp: "« Terre » est un nom complément invariable dans ce composé." },
            { q: "Complétez : « Ils se sont ___ la main. »", options: { a: "serrés", b: "serré", c: "serrée", d: "serrées" }, rep: "b", exp: "« La main » est COD : le participe passé d'un verbe pronominal ne s'accorde pas." },
            { q: "Choisissez la bonne graphie :", options: { a: "Autant pour moi", b: "Au temps pour moi", c: "Au tant pour moi", d: "Otant pour moi" }, rep: "b", exp: "L'expression consacrée est « au temps pour moi »." },
            { q: "Complétez : « ___ personnes sont venues ? »", options: { a: "Combien de", b: "Combien des", c: "Combien du", d: "Combien les" }, rep: "a", exp: "« Combien de » introduit un nom dénombrable au pluriel." },
            { q: "Quelle est la forme correcte au pluriel ?", options: { a: "Des travaux", b: "Des travails", c: "Des travals", d: "Des travaus" }, rep: "a", exp: "Le pluriel régulier de « travail » est « travaux »." },
            { q: "Complétez : « Elle a l'air ___ . »", options: { a: "fatigué", b: "fatiguée", c: "fatigués", d: "fatiguées" }, rep: "b", exp: "« Avoir l'air » + adjectif s'accorde ici avec le sujet féminin." },

            // Grammaire et fonctions
            { q: "Quelle est la nature grammaticale de « rapidement » ?", options: { a: "Adjectif", b: "Adverbe", c: "Préposition", d: "Conjonction" }, rep: "b", exp: "Un mot invariable qui modifie un verbe ou un adjectif est un adverbe." },
            { q: "Dans « Paul mange une pomme », quelle est la fonction de « une pomme » ?", options: { a: "Sujet", b: "COD", c: "COI", d: "Attribut du sujet" }, rep: "b", exp: "Paul mange quoi ? Une pomme (complément d'objet direct)." },
            { q: "Dans « Il parle à son frère », quelle est la fonction de « à son frère » ?", options: { a: "COD", b: "COI", c: "Épithète", d: "Sujet" }, rep: "b", exp: "Répond à « à qui ? » après le verbe." },
            { q: "Quel mode exprime un ordre ou un conseil direct ?", options: { a: "L'indicatif", b: "L'impératif", c: "Le conditionnel", d: "L'infinitif" }, rep: "b", exp: "L'impératif sert à commander, conseiller ou interdire." },
            { q: "Quel temps est « nous aurions fini » ?", options: { a: "Futur antérieur", b: "Conditionnel passé", c: "Plus-que-parfait", d: "Passé antérieur" }, rep: "b", exp: "Auxiliaire au conditionnel présent + participe passé." },
            { q: "Dans « Ce livre intéressant », quelle est la fonction de « intéressant » ?", options: { a: "Attribut", b: "Épithète liée", c: "COD", d: "Apposition" }, rep: "b", exp: "L'adjectif est directement rattaché au nom sans verbe d'état." },
            { q: "Quel pronom est un pronom relatif ?", options: { a: "Celui-ci", b: "Lequel", c: "Chacun", d: "Me" }, rep: "b", exp: "« Lequel » (qui, que, quoi, dont, où) introduit une proposition relative." },
            { q: "Quelle conjonction exprime l'opposition ?", options: { a: "Car", b: "Donc", c: "Mais", d: "Puis" }, rep: "c", exp: "« Mais » marque une opposition ou une restriction." },
            { q: "Dans « Demain, il pleuvra », quel est le temps du verbe ?", options: { a: "Présent", b: "Futur simple", c: "Imparfait", d: "Passé simple" }, rep: "b", exp: "Action située dans l'avenir." },
            { q: "Quel déterminant est un déterminant démonstratif ?", options: { a: "Mon", b: "Ces", c: "Trois", d: "Quelque" }, rep: "b", exp: "« Ce, cet, cette, ces » sont des déterminants démonstratifs." },

            // Conjugaison
            { q: "Conjuguez « aller » à la 1re personne du pluriel au présent de l'indicatif :", options: { a: "Nous allions", b: "Nous allons", c: "Nous irons", d: "Nous allâmes" }, rep: "b", exp: "Présent de l'indicatif : nous allons." },
            { q: "Conjuguez « faire » à la 2e personne du pluriel au présent :", options: { a: "Vous faisez", b: "Vous faites", c: "Vous ferez", d: "Vous faisiez" }, rep: "b", exp: "Forme irrégulière : vous faites." },
            { q: "Quel est l'impératif présent de « savoir » à la 2e personne du singulier ?", options: { a: "Sais", b: "Sache", c: "Saches", d: "Savons" }, rep: "b", exp: "Impératif de savoir : sache, sachons, sachez." },
            { q: "Conjuguez « prendre » au passé simple (3e personne du singulier) :", options: { a: "Il prendit", b: "Il prit", c: "Il prenait", d: "Il a pris" }, rep: "b", exp: "Passé simple : il prit." },
            { q: "Quel est le subjonctif présent de « être » (3e personne du singulier) ?", options: { a: "Est", b: "Soit", c: "Sera", d: "Fut" }, rep: "b", exp: "Il faut qu'il soit." },
            { q: "Conjuguez « pouvoir » au futur simple (1re personne du singulier) :", options: { a: "Je pourrai", b: "Je pourrais", c: "Je peux", d: "Je pouvais" }, rep: "a", exp: "Futur simple : je pourrai (conditionnel : je pourrais)." },
            { q: "Quel est le participe passé de « couvrir » ?", options: { a: "Couvri", b: "Couvert", c: "Couvrant", d: "Couverts" }, rep: "b", exp: "Participe passé : couvert." },
            { q: "Conjuguez « voir » à l'imparfait (1re personne du pluriel) :", options: { a: "Nous voyons", b: "Nous voyions", c: "Nous vîmes", d: "Nous verrons" }, rep: "b", exp: "Imparfait : nous voyions." },
            { q: "Quel temps compose-t-on avec « avoir » au présent + participe passé ?", options: { a: "Plus-que-parfait", b: "Passé composé", c: "Futur antérieur", d: "Passé simple" }, rep: "b", exp: "Le passé composé exprime un fait accompli." },
            { q: "Conjuguez « venir » au passé simple (3e personne du pluriel) :", options: { a: "Ils venèrent", b: "Ils vinrent", c: "Ils venaient", d: "Ils sont venus" }, rep: "b", exp: "Passé simple : ils vinrent." },

            // Vocabulaire, synonymes, antonymes et figures de style
            { q: "Quel est le synonyme le plus proche de « pérenne » ?", options: { a: "Éphémère", b: "Durable", c: "Fragile", d: "Inutile" }, rep: "b", exp: "Pérenne signifie qui dure dans le temps." },
            { q: "Quel est l'antonyme de « ambigu » ?", options: { a: "Flou", b: "Équivoque", c: "Clair", d: "Douteux" }, rep: "c", exp: "Ambigu = qui peut s'interpréter de plusieurs façons ; contraire : clair." },
            { q: "Que signifie l'adjectif « lacunaire » ?", options: { a: "Complet", b: "Incomplet / présentant des manques", c: "Rapide", d: "Bruyant" }, rep: "b", exp: "Un travail lacunaire comporte des lacunes." },
            { q: "Quelle figure de style est « Ce soldat est un lion » ?", options: { a: "Comparaison", b: "Métaphore", c: "Antithèse", d: "Litote" }, rep: "b", exp: "Métaphore : assimilation directe sans outil de comparaison." },
            { q: "Quelle figure de style est « Il pleure comme un torrent » ?", options: { a: "Métaphore", b: "Comparaison", c: "Euphémisme", d: "Hyperbole seule" }, rep: "b", exp: "Présence de l'outil de comparaison « comme »." },
            { q: "Que signifie « pallier un problème » ?", options: { a: "Aggraver un problème", b: "Compensers / remédier à un problème", c: "Ignorer un problème", d: "Créer un problème" }, rep: "b", exp: "On dit « pallier un problème » (sans préposition « à »)." },
            { q: "Quel est le sens de « corroborer » ?", options: { a: "Contredire", b: "Confirmer / renforcer", c: "Effacer", d: "Retarder" }, rep: "b", exp: "Corroborer, c'est apporter une preuve qui confirme." },
            { q: "Quel mot désigne un texte court résumant l'essentiel d'un ouvrage ?", options: { a: "Un roman", b: "Une synthèse", c: "Une épopée", d: "Une fable" }, rep: "b", exp: "La synthèse regroupe et résume les idées clés." },
            { q: "Quel est le contraire de « prolixe » ?", options: { a: "Bavard", b: "Laconique", c: "Abondant", d: "Long" }, rep: "b", exp: "Laconique = qui parle peu, bref." },
            { q: "Que désigne un « oxymore » ?", options: { a: "La répétition d'un son", b: "L'alliance de deux mots de sens contradictoires", c: "Une exagération", d: "Un sous-entendu" }, rep: "b", exp: "Exemple classique : « obscure clarté »." },

            // Expression écrite et compréhension
            { q: "Quel connecteur logique introduit une conséquence ?", options: { a: "Malgré", b: "Par conséquent", c: "Cependant", d: "Afin de" }, rep: "b", exp: "« Par conséquent » marque la conséquence logique." },
            { q: "Quel connecteur logique introduit un but ?", options: { a: "En vue de", b: "Or", c: "Tandis que", d: "D'ailleurs" }, rep: "a", exp: "« En vue de » exprime l'objectif visé." },
            { q: "Dans une lettre administrative, quel est le ton attendu ?", options: { a: "Familier", b: "Courtois, clair et objectif", c: "Ironique", d: "Argotique" }, rep: "b", exp: "La rédaction administrative privilégie la clarté et la neutralité." },
            { q: "Que signifie l'expression « mettre les points sur les i » ?", options: { a: "Écrire en majuscules", b: "Préciser les choses avec fermeté et clarté", c: "Terminer un livre", d: "Corriger l'orthographe" }, rep: "b", exp: "Locution idiomatique signifiant clarifier sans ambiguïté." },
            { q: "Quel est le sens de « à l'instar de » ?", options: { a: "À l'opposé de", b: "À l'image de / comme", c: "Avant", d: "Sans" }, rep: "b", exp: "« À l'instar de » signifie « à l'exemple de »." },
            { q: "Quel signe de ponctuation annonce une énumération ou une explication ?", options: { a: "Le point-virgule", b: "Les deux-points", c: "La virgule", d: "Le trait d'union" }, rep: "b", exp: "Les deux-points introduisent une précision, citation ou liste." },
            { q: "Quel mot est un homonyme de « ver » ?", options: { a: "Verre / vers / vert", b: "Vrai", c: "Vague", d: "Vain" }, rep: "a", exp: "Homophones : ver, verre, vers, vert." },
            { q: "Que signifie « obsolète » ?", options: { a: "Nouveau", b: "Dépassé / tombé en désuétude", c: "Obligatoire", d: "Portable" }, rep: "b", exp: "Ce qui n'est plus en usage est obsolète." },
            { q: "Quel est le pluriel de « bail » ?", options: { a: "Bails", b: "Baux", c: "Bailx", d: "Baus" }, rep: "b", exp: "Le pluriel de « bail » est « baux »." },
            { q: "Dans « Il a beau essayer, il échoue », que signifie « avoir beau » ?", options: { a: "Réussir facilement", b: "Faire des efforts sans résultat", c: "Avoir de la chance", d: "Refuser d'agir" }, rep: "b", exp: "« Avoir beau » marque l'inefficacité d'une action." }],
        "Psychotechnique": [
            // Suites numériques
            { q: "Suite logique : 2, 4, 8, 16, ?", options: { a: "24", b: "32", c: "30", d: "28" }, rep: "b", exp: "On multiplie par 2 à chaque terme : 16 × 2 = 32." },
            { q: "Suite logique : 3, 6, 9, 12, ?", options: { a: "14", b: "15", c: "16", d: "18" }, rep: "b", exp: "On ajoute +3 à chaque étape : 12 + 3 = 15." },
            { q: "Suite logique : 2, 6, 12, 20, 30, ?", options: { a: "40", b: "42", c: "36", d: "44" }, rep: "b", exp: "On ajoute +4, +6, +8, +10, puis +12 : 30 + 12 = 42." },
            { q: "Suite logique : 1, 1, 2, 3, 5, 8, ?", options: { a: "11", b: "12", c: "13", d: "15" }, rep: "c", exp: "Suite de Fibonacci : chaque terme est la somme des deux précédents (5 + 8 = 13)." },
            { q: "Suite logique : 1, 4, 9, 16, 25, ?", options: { a: "30", b: "35", c: "36", d: "49" }, rep: "c", exp: "Ce sont les carrés des entiers : 6² = 36." },
            { q: "Suite logique : 100, 90, 81, 73, 66, ?", options: { a: "60", b: "59", c: "58", d: "61" }, rep: "a", exp: "On retranche 10, 9, 8, 7, puis 6 : 66 - 6 = 60." },
            { q: "Suite logique : 5, 10, 20, 40, ?", options: { a: "60", b: "70", c: "80", d: "100" }, rep: "c", exp: "Chaque nombre est doublé : 40 × 2 = 80." },
            { q: "Suite logique : 2, 5, 11, 23, 47, ?", options: { a: "94", b: "95", c: "96", d: "92" }, rep: "b", exp: "Règle ×2 + 1 : 47 × 2 + 1 = 95." },
            { q: "Suite logique : 81, 27, 9, 3, ?", options: { a: "0", b: "1", c: "2", d: "1,5" }, rep: "b", exp: "On divise par 3 à chaque étape : 3 / 3 = 1." },
            { q: "Suite logique : 4, 7, 13, 25, 49, ?", options: { a: "97", b: "98", c: "96", d: "95" }, rep: "a", exp: "On ajoute +3, +6, +12, +24, puis +48 : 49 + 48 = 97." },
            { q: "Suite logique : 10, 13, 17, 22, 28, ?", options: { a: "34", b: "35", c: "36", d: "33" }, rep: "b", exp: "On ajoute +3, +4, +5, +6, puis +7 : 28 + 7 = 35." },
            { q: "Suite logique : 12, 11, 13, 12, 14, 13, ?", options: { a: "14", b: "15", c: "16", d: "12" }, rep: "b", exp: "Alternance -1 puis +2 : 13 + 2 = 15." },
            { q: "Suite logique : 1, 8, 27, 64, ?", options: { a: "100", b: "125", c: "128", d: "81" }, rep: "b", exp: "Ce sont les cubes : 5³ = 125." },
            { q: "Suite logique : 7, 14, 11, 22, 19, ?", options: { a: "38", b: "35", c: "26", d: "40" }, rep: "a", exp: "Alternance ×2 puis -3 : 19 × 2 = 38." },
            { q: "Suite logique : 0, 3, 8, 15, 24, ?", options: { a: "33", b: "35", c: "36", d: "32" }, rep: "b", exp: "On ajoute +3, +5, +7, +9, puis +11 : 24 + 11 = 35." },

            // Suites alphabétiques
            { q: "Suite de lettres : A, C, E, G, ?", options: { a: "H", b: "I", c: "J", d: "K" }, rep: "b", exp: "On saute une lettre à chaque fois : G → (H) → I." },
            { q: "Suite de lettres : Z, X, V, T, ?", options: { a: "S", b: "R", c: "Q", d: "P" }, rep: "b", exp: "On recule de 2 lettres : T → R." },
            { q: "Suite de lettres : A, D, G, J, ?", options: { a: "L", b: "M", c: "N", d: "O" }, rep: "b", exp: "On avance de +3 dans l'alphabet : J(10) + 3 = M(13)." },
            { q: "Suite de lettres : B, E, H, K, ?", options: { a: "M", b: "N", c: "O", d: "L" }, rep: "b", exp: "On avance de +3 lettres : K(11) + 3 = N(14)." },
            { q: "Suite de lettres : A, B, D, G, K, ?", options: { a: "O", b: "P", c: "Q", d: "N" }, rep: "b", exp: "On ajoute +1, +2, +3, +4, puis +5 : K(11) + 5 = P(16)." },
            { q: "Suite de lettres : C, F, I, L, ?", options: { a: "N", b: "O", c: "P", d: "M" }, rep: "b", exp: "On avance de 3 lettres : L → O." },
            { q: "Suite de lettres : D, H, L, P, ?", options: { a: "S", b: "T", c: "U", d: "V" }, rep: "b", exp: "On avance de +4 lettres : P(16) + 4 = T(20)." },
            { q: "Suite de lettres : AZ, BY, CX, ?", options: { a: "DW", b: "DX", c: "EV", d: "DV" }, rep: "a", exp: "La 1re lettre avance (A,B,C,D) et la 2e recule (Z,Y,X,W)." },

            // Intrus
            { q: "Trouvez l'intrus : Chien, Chat, Lion, Voiture", options: { a: "Chien", b: "Chat", c: "Lion", d: "Voiture" }, rep: "d", exp: "Les trois premiers sont des animaux." },
            { q: "Trouvez l'intrus : 2, 4, 6, 9, 10", options: { a: "2", b: "4", c: "9", d: "10" }, rep: "c", exp: "9 est le seul nombre impair." },
            { q: "Trouvez l'intrus : Carré, Triangle, Cercle, Cube", options: { a: "Carré", b: "Triangle", c: "Cercle", d: "Cube" }, rep: "d", exp: "Le cube est un solide (3D), les autres sont des figures planes (2D)." },
            { q: "Trouvez l'intrus : Janvier, Mars, Avril, Mai", options: { a: "Janvier", b: "Mars", c: "Avril", d: "Mai" }, rep: "c", exp: "Avril compte 30 jours, les autres 31." },
            { q: "Trouvez l'intrus : Rouge, Bleu, Jaune, Ronde", options: { a: "Rouge", b: "Bleu", c: "Jaune", d: "Ronde" }, rep: "d", exp: "Ronde n'est pas une couleur." },
            { q: "Trouvez l'intrus : 16, 25, 36, 48, 64", options: { a: "16", b: "25", c: "48", d: "64" }, rep: "c", exp: "48 n'est pas un carré parfait." },
            { q: "Trouvez l'intrus : Mangue, Orange, Banane, Carotte", options: { a: "Mangue", b: "Orange", c: "Banane", d: "Carotte" }, rep: "d", exp: "La carotte est un légume-racine." },

            // Analogies verbales
            { q: "Main est à Bras ce que Pied est à :", options: { a: "Doigt", b: "Jambe", c: "Tête", d: "Coude" }, rep: "b", exp: "Relation extrémité → membre." },
            { q: "Livre est à Bibliothèque ce que Voiture est à :", options: { a: "Route", b: "Garage", c: "Essence", d: "Moteur" }, rep: "b", exp: "Lieu de rangement habituel." },
            { q: "Médecin est à Hôpital ce que Professeur est à :", options: { a: "École", b: "Marché", c: "Banque", d: "Stade" }, rep: "a", exp: "Lieu de travail principal." },
            { q: "Nuit est à Sombre ce que Jour est à :", options: { a: "Froid", b: "Lumineux", c: "Long", d: "Calme" }, rep: "b", exp: "Caractéristique opposée." },
            { q: "Poisson est à Nager ce que Oiseau est à :", options: { a: "Marcher", b: "Voler", c: "Ramper", d: "Creuser" }, rep: "b", exp: "Mode de déplacement principal." },

            // Problèmes logiques et calculs rapides
            { q: "Si 5 cahiers coûtent 2 500 F, combien coûtent 8 cahiers au même prix ?", options: { a: "3 500 F", b: "4 000 F", c: "4 500 F", d: "5 000 F" }, rep: "b", exp: "1 cahier = 500 F, donc 8 × 500 = 4 000 F." },
            { q: "Un train roule à 60 km/h. Quelle distance parcourt-il en 2 h 30 ?", options: { a: "120 km", b: "150 km", c: "160 km", d: "180 km" }, rep: "b", exp: "60 × 2,5 = 150 km." },
            { q: "Quel est le quart de 200 ?", options: { a: "25", b: "40", c: "50", d: "75" }, rep: "c", exp: "200 / 4 = 50." },
            { q: "Quel est 20 % de 500 ?", options: { a: "50", b: "80", c: "100", d: "120" }, rep: "c", exp: "500 × 0,20 = 100." },
            { q: "Si aujourd'hui est mardi, quel jour sera-t-on dans 10 jours ?", options: { a: "Jeudi", b: "Vendredi", c: "Samedi", d: "Dimanche" }, rep: "b", exp: "10 = 7 + 3 jours ; mardi + 3 jours = vendredi." },
            { q: "Amina a 12 ans. Son père a le triple de son âge. Quel âge a son père ?", options: { a: "24 ans", b: "32 ans", c: "36 ans", d: "40 ans" }, rep: "c", exp: "12 × 3 = 36 ans." },
            { q: "Vous doublez la personne en 2e position dans une course. Quelle est votre nouvelle position ?", options: { a: "1re", b: "2e", c: "3e", d: "4e" }, rep: "b", exp: "Vous prenez la place de la personne doublée, donc la 2e." },
            { q: "Un article à 10 000 F subit une baisse de 10 %. Quel est son nouveau prix ?", options: { a: "8 000 F", b: "9 000 F", c: "9 500 F", d: "9 900 F" }, rep: "b", exp: "10 % de 10 000 = 1 000 ; 10 000 - 1 000 = 9 000 F." },
            { q: "Combien de minutes y a-t-il dans 3 heures et demie ?", options: { a: "180", b: "200", c: "210", d: "240" }, rep: "c", exp: "3 × 60 + 30 = 210 minutes." },
            { q: "Si Paul est plus grand que Moussa et Moussa est plus grand que Ali, qui est le plus petit ?", options: { a: "Paul", b: "Moussa", c: "Ali", d: "Impossible à savoir" }, rep: "c", exp: "Paul > Moussa > Ali, donc Ali est le plus petit." },
            { q: "Quel nombre multiplié par 7 donne 56 ?", options: { a: "6", b: "7", c: "8", d: "9" }, rep: "c", exp: "7 × 8 = 56." },
            { q: "Combien de côtés possède un hexagone ?", options: { a: "5", b: "6", c: "7", d: "8" }, rep: "b", exp: "Un hexagone a 6 côtés." },
            { q: "Si 3 ouvriers font un travail en 6 jours, combien de jours faut-il à 6 ouvriers (même rythme) ?", options: { a: "2 jours", b: "3 jours", c: "4 jours", d: "12 jours" }, rep: "b", exp: "Deux fois plus d'ouvriers = deux fois moins de temps : 6 / 2 = 3 jours." },
            { q: "Dans une classe de 40 élèves, 25 % sont des filles. Combien y a-t-il de filles ?", options: { a: "8", b: "10", c: "12", d: "15" }, rep: "b", exp: "25 % = un quart : 40 / 4 = 10." },
            { q: "Quel nombre manque : (4 + 6) × ? = 50", options: { a: "4", b: "5", c: "6", d: "10" }, rep: "b", exp: "4 + 6 = 10, et 10 × 5 = 50." }
        ]
    },
    Universitaire: {
        L1: { Math: [], Physique: [], Chimie: [], Informatique: [] },
        L2: { Math: [], Physique: [], Chimie: [], Informatique: [] },
        L3: {
            Math: [], Physique: [], Chimie: [], Informatique: {
                "Web Static": questions52.slice(0, 15), "Réseau Sans Fil": [{
                    q:
                        "Quelle norme wifi  corresponde à la bande 5 GHZ /802.11ac ?",
                    option: { a: "wifi 5", b: "wifi 1", c: "Bluetooth 2.0" },
                    rep: "a",
                    exp: "802.11ac est associée au wifi 5."
                },
                ],
                "Gestion de ProjetInformatique": [], "Programmation Système": []
            }
        }
    }
};

// --- 1. INSCRIPTION ---
const formulaire = document.getElementById("formInscription");
if (formulaire) {
    formulaire.addEventListener("submit", function (event) {
        event.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const prenom = document.getElementById("prenom").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("mdp").value;
        const confirmation = document.getElementById("cmdp").value;
        const elNumeroOpt = document.getElementById("numeroOpt");
        const numeroOpt = elNumeroOpt ? elNumeroOpt.value.trim() : "";

        if (password !== confirmation) {
            alert("Les mots de passe ne correspondent pas !");
            return;
        }

        let utilisateurs = [];
        try {
            const brut = localStorage.getItem("utilisateurs");
            const parsed = brut ? JSON.parse(brut) : [];
            utilisateurs = Array.isArray(parsed) ? parsed : [];
        } catch (err) {
            console.warn("Clé utilisateurs corrompue, réinitialisation :", err);
            utilisateurs = [];
        }

        if (utilisateurs.some((u) => u && u.email === email)) {
            alert("Cet email est déjà utilisé pour un compte !");
            return;
        }

        utilisateurs.push({ nom, prenom, email, password, numeroOpt });
        localStorage.setItem("utilisateurs", JSON.stringify(utilisateurs));
        utilisateurs.push({ nom, prenom, email, password, numeroOpt });
        localStorage.setItem("utilisateurs", JSON.stringify(utilisateurs));

        const statut = document.getElementById("messageStatut");
        if (statut) {
            statut.textContent = "Inscription réussie ! Redirection vers la connexion...";
            statut.style.color = "green";
        }

        setTimeout(() => {
            window.location.href = "connexion.html";
        }, 1500);
    });
}

// --- 2. CONNEXION ---
const formConnexion = document.getElementById("formConnexion");
if (formConnexion) {
    formConnexion.addEventListener("submit", function (event) {
        event.preventDefault();

        const emailSaisi = document.getElementById("email").value.trim();
        const mdpSaisi = document.getElementById("mdp").value;
        const messageErreur = document.getElementById("messageErreur");

        const utilisateurs = JSON.parse(localStorage.getItem("utilisateurs")) || [];
        const utilisateurTrouve = utilisateurs.find(
            u => u.email === emailSaisi && u.password === mdpSaisi
        );

        if (utilisateurTrouve) {
            sessionStorage.setItem("prenom", utilisateurTrouve.prenom);
            sessionStorage.setItem("nom", utilisateurTrouve.nom);
            sessionStorage.setItem("email", utilisateurTrouve.email);
            sessionStorage.setItem("numeroOpt", utilisateurTrouve.numeroOpt || "Non renseigné");
            window.location.href = "qcm.html";
        } else if (messageErreur) {
            messageErreur.textContent = "Email ou mot de passe incorrect.";
        }
    });
}

// --- 3. SÉCURITÉ, BIENVENUE & DÉCONNEXION ---
const formulaireQCM = document.getElementById("formQCM");
const prenomConnecte = sessionStorage.getItem("prenom");

if (formulaireQCM && !prenomConnecte) {
    window.location.href = "connexion.html";
}

const btnDeconnexion = document.getElementById("btnDeconnexion");
if (btnDeconnexion) {
    btnDeconnexion.addEventListener("click", function () {
        sessionStorage.clear();
        window.location.href = "connexion.html";
    });
}

const bienvenue = document.getElementById("bienvenue");
if (bienvenue && prenomConnecte) {
    bienvenue.textContent = "Bienvenue " + prenomConnecte;
}

const btnPublicite = document.getElementById("btnPublicite");
if (btnPublicite) {
    btnPublicite.addEventListener("click", () => {
        window.location.href = "publicite.html";
    });
}

const btncarte = document.getElementById("btncarte");
if (btncarte) {
    btncarte.addEventListener("click", () => {
        window.location.href = "carte_noel_interactive.html";
    });
}
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formInscription"); // adaptez l'id si besoin
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nom = document.getElementById("nom")?.value.trim() || "";
        const email = document.getElementById("email")?.value.trim().toLowerCase() || "";
        const motDePasse = document.getElementById("mdp")?.value || "";

        if (!nom || !email || !motDePasse) {
            alert("Veuillez remplir tous les champs.");
            return;
        }

        let utilisateurs = [];
        try {
            const brut = localStorage.getItem("utilisateurs");
            const parsed = brut ? JSON.parse(brut) : [];
            utilisateurs = Array.isArray(parsed) ? parsed : [];
        } catch (err) {
            console.error("Erreur lecture localStorage :", err);
            utilisateurs = [];
        }

        const existeDeja = utilisateurs.some((u) => u.email === email);
        if (existeDeja) {
            alert("Cet email est déjà enregistré.");
            return;
        }

        utilisateurs.push({ nom, email, motDePasse });

        try {
            localStorage.setItem("utilisateurs", JSON.stringify(utilisateurs));
            alert("Compte enregistré !");
        } catch (err) {
            console.error("Erreur écriture localStorage :", err);
            alert("Impossible d'enregistrer dans le stockage local.");
        }
    });
});

// --- 4. NAVIGATION, GÉNÉRATION & CORRECTION PARTIELLE ---
let selectionActuelle = { mode: null, niveau: null, module: null, sousModule: null };
let questionsGenerees = [];


const zoneNiveaux = document.getElementById("zoneNiveaux");
const zoneModules = document.getElementById("zoneModules");
const zoneSousModules = document.getElementById("zoneSousModules");
const listeSousModules = document.getElementById("listeSousModules");
const zoneGeneration = document.getElementById("zoneGeneration");
const conteneurQuestions = document.getElementById("conteneurQuestions");

function melanger(tableau) {
    const copie = [...tableau];
    for (let i = copie.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copie[i], copie[j]] = [copie[j], copie[i]];
    }
    return copie;
}

function recupererPool() {
    if (selectionActuelle.mode === "Concours") {
        const blocConcours = banqueQuestions.Concours;
        if (!blocConcours) return [];

        // Compatibilité si vous aviez gardé un ancien tableau
        if (Array.isArray(blocConcours)) return blocConcours;

        if (!selectionActuelle.sousModule || selectionActuelle.sousModule === "QCM-mélangé") {
            return Object.values(blocConcours).flat();
        }
        return blocConcours[selectionActuelle.sousModule] || [];
    }
    const blocModule = banqueQuestions.Universitaire[selectionActuelle.niveau]?.[selectionActuelle.module];
    if (!blocModule) return [];
    if (Array.isArray(blocModule)) return blocModule;
    if (selectionActuelle.sousModule)
        return blocModule[selectionActuelle.sousModule] || [];
    return Object.values(blocModule).flat();
}

document.addEventListener("DOMContentLoaded", () => {
    const zoneNiveaux = document.getElementById("zoneNiveaux");
    const zoneModules = document.getElementById("zoneModules");
    const zoneSousModules = document.getElementById("zoneSousModules");
    const zoneGeneration = document.getElementById("zoneGeneration");
    const resume = document.getElementById("resumeSelection");

    const btnConcours =
        document.getElementById("btnConcours") ||
        document.querySelector('[data-mode="Concours"]') ||
        Array.from(document.querySelectorAll("button")).find(b =>
            b.textContent.trim().toLowerCase().includes("concours")
        );

    if (!btnConcours) return;

    btnConcours.addEventListener("click", (e) => {
        e.preventDefault();

        selectionActuelle = {
            mode: "Concours",
            niveau: null,
            module: null,
            sousModule: null
        };

        if (zoneNiveaux) zoneNiveaux.hidden = true;
        if (zoneModules) zoneModules.hidden = true;
        if (zoneGeneration) zoneGeneration.hidden = true;
        if (resume) resume.textContent = "Concours — choisissez une épreuve";

        if (typeof afficherEpreuvesConcours === "function") {
            afficherEpreuvesConcours();
        } else if (zoneSousModules) {
            zoneSousModules.hidden = false;
        }
    });
});
function afficherEpreuvesConcours() {
    const zoneSousModules = document.getElementById("zoneSousModules");
    const listeSousModules = document.getElementById("listeSousModules");
    const moduleActuel = document.getElementById("moduleActuel");
    const niveauSousModule = document.getElementById("niveauSousModule");

    if (!zoneSousModules || !listeSousModules) return;

    if (moduleActuel) moduleActuel.textContent = "Épreuves Concours";
    if (niveauSousModule) niveauSousModule.textContent = "Concours";

    listeSousModules.innerHTML = epreuvesConcours.map(ep =>
        `<button type="button" class="btn-sous-module" data-sous="${ep}">${ep}</button>`
    ).join("");

    zoneSousModules.hidden = false;
    if (zoneGeneration) zoneGeneration.hidden = true;

    listeSousModules.querySelectorAll(".btn-sous-module").forEach(btn => {
        btn.addEventListener("click", () => {
            selectionActuelle.sousModule = btn.dataset.sous;
            const resume = document.getElementById("resumeSelection");
            if (resume) {
                resume.textContent = `Concours — ${selectionActuelle.sousModule}`;
            }
            if (zoneGeneration) zoneGeneration.hidden = false;
            mettreAJourLimite(recupererPool());
        });
    });
}

function mettreAJourLimite(pool) {
    const inputNb = document.getElementById("nbQuestions");
    if (!inputNb) return;
    const maxDispo = Math.max(pool.length, 1);
    inputNb.max = maxDispo;
    if (parseInt(inputNb.value, 10) > maxDispo) {
        inputNb.value = maxDispo;
    }
}

document.getElementById("btnModeConcours")?.addEventListener("click", () => {
    selectionActuelle = { mode: "Concours", niveau: null, module: "commun", cour: null };
    if (zoneNiveaux) zoneNiveaux.hidden = true;
    if (zoneModules) zoneModules.hidden = true;
    if (zoneGeneration) zoneGeneration.hidden = false;
    const resume = document.getElementById("resumeSelection");
    if (resume) resume.textContent = "Concours";
    mettreAJourLimite(recupererPool());
});

document.getElementById("btnModeUniversitaire")?.addEventListener("click", () => {
    selectionActuelle = { mode: "Universitaire", niveau: null, module: null, cour: null };
    if (zoneNiveaux) zoneNiveaux.hidden = false;
    if (zoneModules) zoneModules.hidden = true;
    if (zoneGeneration) zoneGeneration.hidden = true;
});

document.querySelectorAll(".btn-niveau").forEach(btn => {
    btn.addEventListener("click", () => {
        selectionActuelle.niveau = btn.dataset.niveau;
        selectionActuelle.module = null;
        selectionActuelle.cour = null;
        const niveauEl = document.getElementById("niveauActuel");
        if (niveauEl) niveauEl.textContent = selectionActuelle.niveau;
        if (zoneModules) zoneModules.hidden = false;
        if (zoneGeneration) zoneGeneration.hidden = true;
    });
});

document.querySelectorAll(".btn-module").forEach(btn => {
    btn.addEventListener("click", () => {
        selectionActuelle.module = btn.dataset.module;
        selectionActuelle.sousModule = null;

        const zoneSousModules = document.getElementById("zoneSousModules");
        const listeSousModules = document.getElementById("listeSousModules");
        const moduleActuel = document.getElementById("moduleActuel");
        const niveauSousModule = document.getElementById("niveauSousModule");
        const resume = document.getElementById("resumeSelection");

        const sousModules = sousModulesConfig[selectionActuelle.module] || [];

        if (zoneSousModules && listeSousModules && sousModules.length) {
            if (moduleActuel) moduleActuel.textContent = selectionActuelle.module;
            if (niveauSousModule) niveauSousModule.textContent = selectionActuelle.niveau || "";

            listeSousModules.innerHTML = [
                `<button type="button" class="btn-sous-module" data-sous="TOUS">Tous</button>`,
                ...sousModules.map(sm =>
                    `<button type="button" class="btn-sous-module" data-sous="${sm}">${sm}</button>`
                )
            ].join("");

            zoneSousModules.hidden = false;
            if (zoneGeneration) zoneGeneration.hidden = true;

            listeSousModules.querySelectorAll(".btn-sous-module").forEach(subBtn => {
                subBtn.addEventListener("click", () => {
                    const choix = subBtn.dataset.sous;
                    selectionActuelle.sousModule = choix === "TOUS" ? null : choix;

                    if (resume) {
                        resume.textContent = `${selectionActuelle.niveau} — ${selectionActuelle.module} (${choix})`;
                    }
                    if (zoneGeneration) zoneGeneration.hidden = false;
                    mettreAJourLimite(recupererPool());
                });
            });
        } else {
            if (zoneSousModules) zoneSousModules.hidden = true;
            if (zoneGeneration) zoneGeneration.hidden = false;
            if (resume) {
                resume.textContent = `${selectionActuelle.niveau} — ${selectionActuelle.module}`;
            }
            mettreAJourLimite(recupererPool());
        }
    });
});


document.addEventListener("DOMContentLoaded", () => {
    if (typeof afficherQcmApercu === "function") {
        afficherQcmApercu();
    }
});

document.querySelectorAll(".btn-cours").forEach(btn => {
    btn.addEventListener("click", () => {
        selectionActuelle.module = btn.dataset.module;
        selectionActuelle.cours = btn.dataset.cours;
        if (zoneGeneration) zoneGeneration.hidden = false;
        const resume = document.getElementById("resumeSelection");
        if (resume) resume.textContent = `${selectionActuelle.niveau} — ${selectionActuelle.module} — ${selectionActuelle.cour}`;
        mettreAJourLimite(recupererPool());
    });
});

document.getElementById("btnGenerer")?.addEventListener("click", () => {
    const pool = recupererPool();
    if (!pool.length) {
        alert("Aucune question disponible pour ce module pour l'instant.");
        return;
    }

    const demande = parseInt(document.getElementById("nbQuestions").value, 10) || 1;
    const quantite = Math.min(Math.max(demande, 1), pool.length);
    questionsGenerees = melanger(pool).slice(0, quantite);

    if (conteneurQuestions) {
        conteneurQuestions.innerHTML = questionsGenerees.map((item, idx) => {
            const name = "q" + (idx + 1);
            const radios = Object.entries(item.options)
                .map(([cle, texte]) =>
                    `<label class="option"><input type="radio" name="${name}" value="${cle}"> ${cle}) ${texte}</label><br>`
                )
                .join("");
            return `<fieldset><legend>Question ${idx + 1} : ${item.q}</legend>${radios}</fieldset>`;
        }).join("");
    }

    if (formulaireQCM) {
        formulaireQCM.hidden = false;
        formulaireQCM.querySelectorAll("input, button[type='submit']").forEach(el => {
            el.disabled = false;
        });
    }
    const zoneResultat = document.getElementById("resultat");
    if (zoneResultat) zoneResultat.hidden = true;
});

if (formulaireQCM) {
    formulaireQCM.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!questionsGenerees.length) return;

        let score = 0;
        let traites = 0;
        let details = "";

        questionsGenerees.forEach((item, idx) => {
            const name = "q" + (idx + 1);
            const choix = document.querySelector(`input[name="${name}"]:checked`);

            if (!choix) {
                details += `<p class="non-traite">Question ${idx + 1} : Non traitée (0 pt)</p>`;
            } else {
                traites++;
                if (choix.value === item.rep) {
                    score++;
                    details += `<p class="correct">Question ${idx + 1} : Bonne réponse !</p>`;
                } else {
                    details += `<p class="incorrect">Question ${idx + 1} : Mauvaise réponse (attendu : ${item.rep})</p>`;
                }
            }
            details += `<p>${item.exp}</p>`;
        });

        const total = questionsGenerees.length;
        const note = (score / total) * 20;
        const zoneResultat = document.getElementById("resultat");

        if (zoneResultat) {
            zoneResultat.hidden = false;
            zoneResultat.innerHTML =
                `<h2>Résultat de l'évaluation</h2>` +
                `<h3>Questions traitées : ${traites} / ${total}</h3>` +
                `<h3>Score : ${score} / ${total}</h3>` +
                `<h3>Note : ${note.toFixed(2)} / 20</h3>` +
                details;

            formulaireQCM.querySelectorAll("input").forEach(input => {
                input.disabled = true;
            });
            const boutonSubmit = formulaireQCM.querySelector("button[type='submit']");
            if (boutonSubmit) boutonSubmit.disabled = true;

            zoneResultat.scrollIntoView({ behavior: "smooth" });
        }
    });
}