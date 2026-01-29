//L'idea è creare un'unica funzione da utilizzare per creare ogni card, a prescindere da come viene creata:
// 1. Creare una card a partire da un oggetto
// 2. Ciclo for per passare i singoli oggetti
// 3. Collegamento input-form > JS

// Array/Form ---> Funzione ---> Generazione card nel dom

//dichiarazione variabili

const profileRecipient = document.getElementById("profile-recipient");

const formInput = document.querySelector("form");
const fullName = document.getElementById("full-name");
const jobRole = document.getElementById("job-role");
const emailAddress = document.getElementById("email-address");
const portrait = document.getElementById("portrait");

const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }

];

//destructuring ogg. letterali
//const { name, role, email, img } = profileObj;

//funzione per creare card

const createCard = (object) => {
  const { name, role, email, img } = object;
  const newCard = document.createElement("div");
  //https://developer.mozilla.org/en-US/docs/Web/API/Element/className
  newCard.className = "col-12 col-md-6 col-lg-4 mb-3";
  newCard.innerHTML =
      `<div class="card bg-light">
            <div class="row g-0">
              <div class="col-md-4">
                <img src="${img}" class="img-fluid rounded-start h-100 object-fit-cover" alt="Immagine profilo">
              </div>
              <div class="col-md-8">
                <div class="card-body">
                  <h2 class="card-title">${name}</h2>
                  <p class="card-text">${role}</p>
                  <p class="card-text"><small class="text-muted">${email}</small></p>
                </div>
              </div>
            </div>
          </div>`;
  return newCard; 
}

createCard(teamMembers);

// COLLEGAMENTO E POSIZIONAMENTO DIV(CARD)-->HTML
function renderProfiles(array) {
  const profileRecipient = document.getElementById("profile-recipient");
  for (let index = 0; index < array.length; index++) {
    const currentTeamMember = array[index];
    profileRecipient.append(createCard(currentTeamMember))
  }
}

renderProfiles(teamMembers);


// Collegamento form-JS
formInput.addEventListener("submit", function (event) {
  event.preventDefault();
  const newTeamMember = {
    name: fullName.value,
    role: jobRole.value,
    email: emailAddress.value,
    img: portrait.value
  };
  teamMembers.push(newTeamMember);
  profileRecipient.append(createCard(newTeamMember));
  formInput.reset()
});
