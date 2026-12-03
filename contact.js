const contact =[ {nom:"henri",prenom:"kk",tel:256665,email:"lplpplgmail.com",ville:"paris",age:89},
                {nom:"louis",prenom:"jdj",tel:263333,email:"mllllmgmail.com",ville:"latestedebuch",age:12},
                {nom:"gabriel",prenom:"jdjd",tel:3333,email:"dffdgmail.com",ville:"gujanmestras", age:26},
                {nom:"anthony",prenom:"hfhf",tel:325666,email:"hghggmail.com",ville:"biganos",age:56},
                {nom:"jean-louis",prenom:"ty",tel:59955,email:"lhlhgmail.com",ville:"marcheprime" , age:47},
                {nom:"aurore",prenom:"rere",tel:899,email:"ngnggmail.com",ville:"ares", age:63},
                {nom:"charles",prenom:"rffr",tel:112,email:"gkgkgkgmail.com",ville:"legecapferret", age:25},
                {nom:"juju",prenom:"gddk",tel:66661,email:"khkhkgmail.com",ville:"andernoslesbains", age:41}
]
const afficherContact = () => {
    contact.forEach(v =>{
     console.log(v.nom , v.prenom,v.tel,v.email,v.ville)
    })
}

const RechercherUnContact = () =>{
    console.log("rechercher un contact")
    const recherchenometprenom = prompt("entrer votre nom et prenom")

  const resultatnometprenom = contact.find(p => p.nom && p.prenom === recherchenometprenom) 

  if(recherchenometprenom != resultatnometprenom){
    console.log("le nom et prenom n existe pas ")
  }
  else{
    console.log(`nom et prnom:${recherchenometprenom}`)
  }
}
const FilterParVilles = () =>{
    console.log("filter par villes")
    let nombrespersonnes = 0
    const rechercheville = prompt("entrer votre ville")

    const resultatville = contact.filter(m => rechercheville === m.ville)

    if(rechercheville != resultatville){
        console.log("la ville n existe pas")
    }
    if(resultatville.length === 0){
        console.log("il ya pas de gens qui habitent dans cette ville")
    }
    else (
        nombrespersonnes +
        console.log(`il y a ${resultatville.length} personne qui habite sur ${rechercheville}`)
    )
}

const FilterparAge = () => {
    console.log("filter par age")
    const recherchepersonne = prompt("entrer le nom d une personne")

    const resultatpersonneage= contact.filter(p => p.age > 60 && recherchepersonne === "henri" )
    const resultatpersonnejeune = contact.filter(k => k.age > 18 && recherchepersonne === "gabriel" || recherchepersonne ==="charles")
    
    if(recherchepersonne === resultatpersonneage){
        console.log(`${recherchepersonne} est une personne age`)
    }
    if(recherchepersonne === resultatpersonnejeune){
        console.log(`${recherchepersonne} est une jeune personne`)
    }
    else {
      console.log(`${recherchepersonne} n existe pas dans les contacts`)
    }
}
const TrierContact = () =>{
    console.log("trier contact")
      contact.sort((a,b) => a.nom.localeCompare(b.nom)) 
      console.log(contact)
}
const SupprimerContact = () =>{
    console.log("supprimer contact")
    const saissie = prompt("entrer le nom et prenom du contact a supprimer")
    const nompremon = ["henri kk","louis jdj","gabriel jdjd","anthony hfhf","jean-louis ty","aurore rere","charles rffr"]
    const index = nompremon.indexOf(saissie)
    if (index !== -1){
        nompremon.splice(index,saissie)
    }
    else{
        console.log("contact introuvable")
    }
}
const AjouterUnContact = () =>{
    console.log("ajouter un contact")
    const nom = prompt(`entrer le nom`)
    const prenom = prompt(`entrer le prenom`)
    const age = Number.prompt("entrer l age de la personne")
    const email = prompt("entrez l email de la personne")
    const ville = prompt("entrez la ville de la personne")
    const tel = Number.prompt("entrez le telephone de la personne")

    if(nom === "" || nom === null){
        console.log("vous n avez pas rentrer de donnes")
    }
    else if ( prenom === "" || prenom === null){
        console.log("vous n avez pas saissie le nom")
    }
    else if (isNaN(age) || age <= 0)
        console.log("vous n avez pas saissie le prenom")
    else if (email === "" || email === null)
    {
        console.log(" vous n avez pas saissie le telephone")
    }
    else if(isNaN(Number(tel)) || tel === null){
        console.log("le telephone doit etre saissie en chiffre")
    }
    else if(ville ===""|| ville === null){
        console.log("vous n avez pas saissie la ville")
    }
    else{
         const nouveauContact = {
            nom: nom,
            prenom: prenom,
            age: age,
            email: email,
            ville: ville,
            tel: tel
        };
        contact.push(nouveauContact)
        console.log("contact ajoute avec succes")

    }
}
const Statistiques = () => {

    // Nombre total de contacts
    console.log("Nombre total de contacts : " + contacts.length);

    // Calcul de l'âge moyen
    let somme = 0;

    for (let i = 0; i < contact.length; i++) {
        somme += contact[i].age;
    }

    let moyenne = somme / contact.length;

    console.log("Age moyen : " + moyenne);

    // Contact le plus âgé
    let plusAge = contact[0];

    for (let i = 1; i < contact.length; i++) {
        if (contact[i].age > plusAge.age) {
            plusAge = contact[i];
        }
    }

    console.log("Contact le plus âgé : " + plusAge.nom);

    // Contact le plus jeune
    let plusJeune = contact[0];

    for (let i = 1; i < contact.length; i++) {
        if (contact[i].age < plusJeune.age) {
            plusJeune = contact[i];
        }
    }

    console.log("Contact le plus jeune : " + plusJeune.nom);
}
console.log("MON GESTIONNAIRE DE CONTACTS")
console.log("==================================================")

let option = 9
do{

    console.log("======menu principal====")
    console.log("1.Afficher tous les contacts")
    console.log("2.Rechercher un contact")
    console.log("3.Filtrer par ville ")
    console.log("4.filtrer par tranche d age")
    console.log("5.trier les contacts")
    console.log("6.Ajouter un contact")
    console.log("7.Supprimer un contact")
    console.log("8.Statistiques")
    console.log("9.Quitter")

    option = +prompt("entrer le nombre de 1 a 9")

    switch (option){

        case 1:
            afficherContact()
            break
        case 2:
            RechercherUnContact()
            break
        case 3 :
            FilterParVilles()
            break
        case 4:
            FilterparAge()
            break
        case 5:
            TrierContact()
            break
        case 6:
            AjouterUnContact()
            break
        case 7:
            SupprimerContact()
            break
        case 8 :
            Statistiques()
            break
        case 9 :
            console.log("au revoir")
            break
        default:
            console.log("votre saissie n existe pas")

    }
}while(option != 9)
