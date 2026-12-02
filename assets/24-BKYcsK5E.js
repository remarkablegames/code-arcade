import{i as e}from"./index-CGXoLvQJ.js";import{r as t,t as n}from"./sprites-BBwFSzAc.js";import{t as r}from"./texts-BNBRxv-Z.js";var i=24,a=`addEventListener`,o=`addEventListener('click', callback)`,s=`
${t({pos:`50, 100`})}
${n({pos:`center()`})}

${e(24)}

onKeyPress(() => {
  debug.log('Key press disabled!')
})

${r(`Listen to click`)}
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
`;export{o as hint,i as level,s as prescript,c as script,a as title};