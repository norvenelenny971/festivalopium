function afficherJour(jour) {
  const zone = document.querySelector("#" + jour);
  const concerts = programme
    .filter((ev) => ev.jour === jour)
    .filter((ev) => ev.type() === "Concert");

  concerts.sort((a, b) => b.heureDebut.localeCompare(a.heureDebut));
  zone.innerHTML = concerts.map((ev) => ev.ligne()).join("");
}

afficherJour("vendredi");
afficherJour("samedi");
afficherJour("dimanche");
