import {initRouter, renderRoute} from "./router.js"
import {store, loadSongsIndex} from "./store.js"
import {Settings} from "./components/Settings.js"

window.store = store

async function start(){

await loadSongsIndex()

initRouter()

renderRoute()

document.getElementById("settingsPanel").innerHTML = Settings()

document.body.dataset.theme = store.theme
document.body.style.fontFamily = store.font

if("serviceWorker" in navigator){
navigator.serviceWorker.register("sw.js")
}

}

start()