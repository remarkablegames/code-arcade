import{i,n,r}from"./index-D-kA6viJ.js";import{n as o,r as e,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=14,c=`For Loop`,l=`Array(42).fill().map(...).join('')`,u=Array.from(Array(42).keys()).map(()=>`answer`).join(``),d=`
${s()}

${e({pos:`100, 100`})}
${o({pos:`center()`,obj:JSON.stringify({password:u})})}

${r()}
${i(14)}
${n(u)}

${t(`Repeat the password`)}
`,f=`
/**
 * A for loop repeats a block of code
 */

const key = get('key')[0]

// password = 'answer' repeated 42 times
let password = 'answer' + 'answer'

key.password = password
`;export{l as hint,a as level,d as prescript,f as script,c as title};