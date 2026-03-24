import {store, loadSong} from "../store.js"

window.openSettings = function(){
document.getElementById("settingsPanel").classList.toggle("hidden")
}

window.searchSongs = async function(q){

q=q.toLowerCase()

const res=[]

for(const s of store.songsIndex){

const song = await loadSong(s.id)

if(
s.title.toLowerCase().includes(q) ||
song.fullText.includes(q)
){
res.push(s)
}

}

render(res)

}

function render(list){

const el = document.querySelector(".song-list")
el.innerHTML = list.map(s=>`
<div class="song-card" onclick="location.hash='#song/${s.id}'">
🎵 ${s.title}
</div>
`).join("")

}

export function SongList(){

setTimeout(()=>render(store.songsIndex))

return `
<div class="toolbar">
<input class="search" placeholder="поиск" oninput="searchSongs(this.value)">
<button class="btn" onclick="openSettings()">⚙️</button>
</div>

<div class="song-list"></div>
`
}