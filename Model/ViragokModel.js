
import {viragLista} from "../adat.js";
export default class ViragokModel {
    #viragLista = []
    constructor() {
        this.#viragLista = viragLista;
    }
    getLista() {
        return JSON.parse(JSON.stringify(this.#viragLista));
    }

    kedvencModell(id) {
        console.log(id);
        let obj = this.#viragLista.find((elem) => elem.id == id);
        obj.kedvenc=true;
        console.log(this.#viragLista);
    }
}