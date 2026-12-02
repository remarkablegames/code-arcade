import{i as e,n as t,r as n}from"./index-CGXoLvQJ.js";import{n as r,r as i,s as a}from"./sprites-BBwFSzAc.js";import{t as o}from"./texts-BNBRxv-Z.js";var s=14,c=`For Loop`,l=`Array(42).fill().map(...).join('')`,u=Array.from(Array(42).keys()).map(()=>`answer`).join(``),d=`
${a()}

${i({pos:`100, 100`})}
${r({pos:`center()`,obj:JSON.stringify({password:u})})}

${n()}
${e(14)}
${t(u)}

${o(`Repeat the password`)}
`,f=`
/**
 * A for loop repeats a block of code
 */

const key = get('key')[0]

// password = 'answer' repeated 42 times
let password = 'answer' + 'answer'

key.password = password
`;export{l as hint,s as level,d as prescript,f as script,c as title};