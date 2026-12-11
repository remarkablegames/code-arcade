import{i as e,r as t}from"./index-CGXoLvQJ.js";import{r as n,s as r}from"./sprites-BBwFSzAc.js";import{t as i}from"./texts-BNBRxv-Z.js";var a=17,o=`setTimeout`,s=`2nd argument of setTimeout() is delay in ms`,c=`
${r()}
${n({pos:`center()`})}

${t()}
${e(17)}

${i(`How to not wait?`)}
`,l=`
/**
 * setTimeout() executes a function once the timer expires
 */

const MILLISECOND = 1
const SECOND = MILLISECOND * 1000
const MINUTE = SECOND * 60

setTimeout(() => {
  add([sprite('exit'), area(), 'exit'])
}, 5 * MINUTE)
`;export{s as hint,a as level,c as prescript,l as script,o as title};