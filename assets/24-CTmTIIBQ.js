import{i}from"./index-D-kA6viJ.js";import{r,t}from"./sprites-BBwFSzAc.js";import{t as n}from"./texts-BNBRxv-Z.js";var e=24,a=`addEventListener`,o=`addEventListener('click', callback)`,s=`
${r({pos:`50, 100`})}
${t({pos:`center()`})}

${i(24)}

onKeyPress(() => {
  debug.log('Key press disabled!')
})

${n(`Listen to click`)}
`,c=`
/**
 * addEventListener() allows you to add an event handler
 */

const player = get('player')[0]
const event = ''

function callback() {
  player.moveTo(mousePos())
}

addEventListener(event, null)
`;export{o as hint,e as level,s as prescript,c as script,a as title};