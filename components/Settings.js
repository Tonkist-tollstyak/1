import {setTheme, setFont} from "../theme.js"

export function Settings(){

return `
<h3>Theme</h3>

<div class="settingBlock">
<button onclick="setTheme('dark')">dark</button>
<button onclick="setTheme('light')">light</button>
<button onclick="setTheme('t1')">1</button>
<button onclick="setTheme('t2')">2</button>
<button onclick="setTheme('t3')">3</button>
<button onclick="setTheme('t4')">4</button>
<button onclick="setTheme('t5')">5</button>
<button onclick="setTheme('t6')">6</button>
<button onclick="setTheme('t7')">7</button>
<button onclick="setTheme('t8')">8</button>
<button onclick="setTheme('t9')">9</button>
</div>

<h3>Font</h3>

<div class="settingBlock">
<button onclick="setFont('sans-serif')">Sans</button>
<button onclick="setFont('serif')">Serif</button>
<button onclick="setFont('monospace')">Mono</button>
<button onclick="setFont('cursive')">Cursive</button>
</div>
`
}