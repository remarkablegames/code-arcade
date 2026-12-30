import{i,r}from"./index-D-kA6viJ.js";import{r as n,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=17,o=`setTimeout`,e=`2nd argument of setTimeout() is delay in ms`,c=`
${s()}
${n({pos:`center()`})}

${r()}
${i(17)}

${t(`How to not wait?`)}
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
`;export{e as hint,a as level,c as prescript,l as script,o as title};