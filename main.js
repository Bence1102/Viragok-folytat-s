import { viragLista } from "./adat.js";
import AdminViragok from "../view/admin/AdminViragok.js";
import Viragok from "../view/public/Viragok.js";

document.getElementById("virag").addEventListener("click", () => {
    document.querySelector("article").innerHTML = ""
    new Viragok(viragLista, document.querySelector("article"))
})
document.getElementById("admin").addEventListener("click", () => {
    document.querySelector("article").innerHTML = ""
    new AdminViragok(viragLista, document.querySelector("article"))
})

window.addEventListener("kivalaszt", (event) => {
    console.log(event.detail)
})
window.addEventListener("torol", (event) => {
    console.log(event.detail)
})




import ViragokController from "./Controller/ViragokController.js";

new ViragokController();
document.getElementById("virag").addEventListener("click", () => {
    new ViragokController();
})



window.addEventListener("kivalaszt", (event) => {
    console.log(event.detail)
});



