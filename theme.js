import {store} from "./store.js"

export function setTheme(t){
store.theme = t
localStorage.setItem("theme",t)
document.body.dataset.theme=t
}

export function setFont(f){
store.font=f
localStorage.setItem("font",f)
document.body.style.fontFamily=f
}