const formConnexion = document.getElementById("formConnexion");
if (formConnexion) {
    formConnexion.addEventListener("submit", function(event) {
        event.preventDefault();
        
        const emailSaisi = document.getElementById("email").value;
        const mdpSaisi = document.getElementById("mdp").value;
        const messageErreur = document.getElementById("messageErreur");
        
        // Récupérer les utilisateurs enregistrés
        let utilisateurs = JSON.parse(localStorage.getItem("utilisateurs")) || [];
        
        // Chercher si un compte correspond
        const utilisateurTrouve = utilisateurs.find(u => u.email === emailSaisi && u.password === mdpSaisi);
        
        if (utilisateurTrouve) {
            // Sauvegarder l'utilisateur connecté dans sessionStorage pour la session en cours
            sessionStorage.setItem("prenom", utilisateurTrouve.prenom);
            sessionStorage.setItem("nom", utilisateurTrouve.nom);
            const connectRéussie = document.getElementById("messageConnectRéussie");
        if(connectRéussie){
            connectRéussie.textContent = "Connexion réussie ! Bienvenue ";
            connectRéussie.style.color = "green";
        }
           
            setTimeout(function() {
            window.location.href = "qcm.html";
        }, 1500);
        
        } else {
            messageErreur.textContent = "Email ou mot de passe incorrect.";
        }
    });
}