btnCreate.onclick = function () {
    let prenom = prompt("Entrez votre prénom");

    if (prenom && prenom.trim() !== "") {
        setCookie("prenom", prenom, 7);
        message.textContent = "✅ Cookie créé : " + prenom;
    } else {
        message.textContent = "❌ Prénom invalide";
    }
};


btnShow.onclick = function () {
    let cookie = getCookie("prenom");

    if (cookie) {
        message.textContent = "👋 Bonjour " + cookie;
    } else {
        message.textContent = "❌ Aucun cookie trouvé";
    }
};

btnDelete.onclick = function () {
    delCookie("prenom");
    message.textContent = "🗑️ Cookie supprimé";
};





// Je récupère le cookie portant le nom "prenom"
let cookie = getCookie("prenom");

// Je regarde si la variable cookie est vide ou null
if(cookie == "" || cookie == null || cookie == "null") {
    // Si oui, je demande à la personne d'entrer son nom
    let prenom = prompt("Qui êtes vous ?");
    
    // Vu qu'aucun cookie n'existe, je le cré
    // Et je le fais expiré dans 7 jours
    setCookie("prenom", prenom, 7);
} else {
    // Si non, je lui dis bonjour
    alert("Bonjour " + cookie);
}

// Je demande si l'on veut que je supprime le cookie
if(confirm("Voulez vous supprimer le cookie ?")) {
    delCookie("prenom");
}


// Fonction pour créer un cookie
function setCookie(c_name, value, exdays) {
    let date = new Date();
    date.setTime(date.getTime()+(exdays * 24 * 60 * 60 * 1000));
    let exdate = "; expires="+date.toGMTString();
    
    document.cookie = c_name + "=" + value + exdate;
}

// Fonction pour récuprérer un cookie
function getCookie(c_name) {
    let c_value = document.cookie;
    let c_start = c_value.indexOf(" " + c_name + "=");
    
    if (c_start == -1) {
        c_start = c_value.indexOf(c_name + "=");
    }
    
    if (c_start == -1) {
        c_value = null;
    } else {
        c_start = c_value.indexOf("=", c_start) + 1;
        let c_end = c_value.indexOf(";", c_start);
        
        if (c_end == -1) {
            c_end = c_value.length;
        }
        
        c_value = unescape(c_value.substring(c_start,c_end));
    }
    return c_value;
}

// Fonction pour supprimer un cookie
function delCookie(c_name) {
    setCookie(c_name, "", -1);
}

