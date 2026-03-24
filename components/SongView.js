import {store, loadSong} from "../store.js"
import {transposeChord} from "../chord.js"

window.transpose = function(step){
store.transpose+=step
renderSong()
}

window.toggleChords = function(){
store.showChords=!store.showChords
renderSong()
}

window.fontSize = function(step){
store.fontSize+=step
localStorage.setItem("fontSize",store.fontSize)
renderSong()
}

async function renderSong(){

const id = location.hash.split("/")[1]
const song = await loadSong(id)

const el = document.querySelector(".lyrics")

el.style.fontSize = store.fontSize+"px"

el.innerHTML = song.lyrics.map(l=>`
<div class="line">
${l.line.map(w=>`
<span class="word">
${store.showChords && w.chord ? `<span class="chord">${transposeChord(w.chord,store.transpose)}</span>`:""}
${w.word}
</span>
`).join("")}
</div>
`).join("")

}

export function SongView(id){

setTimeout(renderSong)

return `
<div class="playerToolbar">
<button class="btn" onclick="location.hash=''">←</button>
<button class="btn" onclick="transpose(-1)">−</button>
<button class="btn" onclick="transpose(1)">+</button>
<button class="btn" onclick="toggleChords()">🎸</button>
<button class="btn" onclick="fontSize(-2)">A−</button>
<button class="btn" onclick="fontSize(2)">A+</button>
</div>

<div class="lyrics"></div>
`
}