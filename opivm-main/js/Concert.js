class Concert extends Evenement {
  type() {
    return "Concert";
  }

  nom() {
    return this.artiste;
  }

  resume() {
    return this.titre;
  }

  ligne() {
    return `
      <li>
        <span class="affiche-nom">${this.artiste}</span>
        <span>${this.heureDebut}, ${this.scene.nom}</span>
      </li>`;
  }
}
