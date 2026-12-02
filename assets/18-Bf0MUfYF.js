import{i as e,r as t}from"./index-CGXoLvQJ.js";import{r as n,t as r}from"./sprites-BBwFSzAc.js";import{t as i}from"./texts-BNBRxv-Z.js";var a=18,o=`setInterval`,s=`2nd argument of setInterval() is delay in ms`,c=`
${n({pos:`center()`})}
${r()}

${t(50)}
${e(18)}

${i(`Exit in a loop`)}
`,l=`
/**
 * setInterval() calls a function at specified periods
 */

const MILLISECOND = 1
const SECOND = MILLISECOND * 1000

const exit = get('exit')[0]

setInterval(() => {
  exit.moveTo(
    randi(width()),
    randi(height()),
  )
}, 2 * SECOND)
`;export{s as hint,a as level,c as prescript,l as script,o as title};