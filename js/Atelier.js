class Atelier extends Evenement {
  constructor(id, titre, jour, heureDebut, duree, scene, artiste, description, places) {
    super(id, titre, jour, heureDebut, duree, scene, artiste, description);
    this.places = places;
  }

  type() {
    return "Atelier";
  }

  resume() {
    return super.resume() + ", " + this.places + " places";
  }
}
