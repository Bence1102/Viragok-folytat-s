import { viragLista } from "../adat.js";

export default class AdminViragokModel {
    #lista = [];

    constructor() {
        this.#lista = viragLista;
    }

    getLista() {
        return JSON.parse(JSON.stringify(this.#lista));
    }

    torol(id) {
        this.#lista = this.#lista.filter(v => v.id != id);
    }

    frissit(id, ujAdatok) {
        let index = this.#lista.findIndex(v => v.id == id);
        if (index !== -1) {
            this.#lista[index] = { ...this.#lista[index], ...ujAdatok };
        }
    }

    hozzaad(virag) {
        this.#lista.push(virag);
    }
}
