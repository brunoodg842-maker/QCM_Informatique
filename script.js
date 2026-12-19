// --- 1. GESTION DE L'INSCRIPTION ---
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

        const utilisateurs = JSON.parse(localStorage.getItem("utilisateurs")) || [];
        const existeDeja = utilisateurs.some(u => u.email === email);

        if (existeDeja) {
            alert("Cet email est déjà utilisé pour un compte !");
            return;
        }

        utilisateurs.push({ nom, prenom, email, password, numeroOpt });
        localStorage.setItem("utilisateurs", JSON.stringify(utilisateurs));

        const statut = document.getElementById("messageStatut");
        if (statut) {
            statut.textContent = "Inscription réussie ! Redirection vers la connexion...";
            statut.style.color = "green";
        }

        setTimeout(function () {
            window.location.href = "connexion.html";
        }, 1500);
    });
}

// --- 2. GESTION DE LA CONNEXION ---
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

// --- 3. PAGE QCM : SÉCURITÉ, BIENVENUE ET DÉCONNEXION ---
const formulaireQCM = document.getElementById("formQCM");
const prenomConnecte = sessionStorage.getItem("prenom");
const numeroOpt = sessionStorage.getItem("numeroOpt") || "Non renseigné";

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

const affichageNumeroOpt = document.getElementById("affichageNumeroOpt");
if (affichageNumeroOpt) {
    affichageNumeroOpt.textContent = numeroOpt;
}

// --- 4. CORRECTION DU QCM ---
if (formulaireQCM) {
    formulaireQCM.addEventListener("submit", function (event) {
        event.preventDefault();

        const bonnesReponses = {
            q1: "a", q2: "b", q3: "b", q4: "a", q5: "b", q6: "b", q7: "a", q8: "b", q9: "a", q10: "a",
            q11: "a", q12: "b", q13: "a", q14: "b", q15: "a", q16: "b", q17: "a", q18: "a", q19: "a", q20: "b",
            q21: "a", q22: "a", q23: "c", q24: "a", q25: "a", q26: "a", q27: "a", q28: "a", q29: "a", q30: "b",
            q31: "a", q32: "b", q33: "a", q34: "a", q35: "a", q36: "b", q37: "b", q38: "b", q39: "a", q40: "b",
            q41: "a", q42: "a", q43: "a", q44: "a", q45: "a", q46: "b", q47: "a", q48: "a", q49: "b", q50: "a",
            q51: "a", q52: "a"
        };

        const explication = [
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

        const totalQuestions = Object.keys(bonnesReponses).length;
        let score = 0;
        let traites = 0;
        let correction = "";

        for (let i = 1; i <= totalQuestions; i++) {
            const question = "q" + i;
            const choix = document.querySelector('input[name="' + question + '"]:checked');

            if (!choix) {
                correction += "<p class='non-traite'>Question " + i + " : Non traitée (0 pt)</p>";
            } else {
                traites++;
                const reponse = choix.value;
                if (reponse === bonnesReponses[question]) {
                    score++;
                    correction += "<p class='correct'>Question " + i + " : Bonne réponse !</p>";
                } else {
                    correction += "<p class='incorrect'>Question " + i + " : Mauvaise réponse !</p>";
                }
            }
            correction += "<p>" + (explication[i - 1] || "") + "</p>";
        }

        const note = (score / totalQuestions) * 20;
        const resultat = document.getElementById("resultat");

        if (resultat) {
            resultat.hidden = false;
            resultat.innerHTML =
                "<h2>Résultat de l'évaluation</h2>" +
                "<h3>Score : " + score + " / " + totalQuestions + "</h3>" +
                "<h3>Note : " + note.toFixed(2) + " / 20</h3>" +
                correction;

            formulaireQCM.querySelectorAll("input").forEach(function (input) {
                input.disabled = true;
            });

            const boutonSubmit = formulaireQCM.querySelector("button[type='submit']");
            if (boutonSubmit) {
                boutonSubmit.disabled = true;
            }

            resultat.scrollIntoView({ behavior: "smooth" });
        }
    });
}