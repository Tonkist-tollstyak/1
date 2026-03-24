import {SongList} from "./components/SongList.js"
import {SongView} from "./components/SongView.js"

export function initRouter(){
window.addEventListener("hashchange", renderRoute)
}

export function renderRoute(){

const app = document.getElementById("app")
const hash = location.hash

if(hash.startsWith("#song/")){
const id = hash.split("/")[1]
app.innerHTML = SongView(id)
}else{
app.innerHTML = SongList()
}

}