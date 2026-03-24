const notes=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]

export function transposeChord(chord,step){

let n = notes.indexOf(chord)

if(n===-1) return chord

return notes[(n+step+12)%12]
}