export const store = {
songsIndex: [],
songsCache:{},
fontSize: parseInt(localStorage.getItem("fontSize") || 18),
transpose:0,
showChords:true,
theme: localStorage.getItem("theme") || "dark",
font: localStorage.getItem("font") || "sans-serif"
}

export async function loadSongsIndex(){
store.songsIndex = await fetch("songs/index.json").then(r=>r.json())
}

export async function loadSong(id){

if(store.songsCache[id]) return store.songsCache[id]

const song = await fetch(`songs/${id}.json`).then(r=>r.json())

store.songsCache[id] = song

song.fullText = song.lyrics
.map(l=>l.line.map(w=>w.word).join(" "))
.join(" ")
.toLowerCase()

return song
}