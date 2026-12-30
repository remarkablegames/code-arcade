import{i,n,r}from"./index-D-kA6viJ.js";import{n as o,r as e,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=12,c=`Variables`,l=(new Date().getFullYear()+12)*31337,u=String(l),d=`
${s()}

${e({pos:`100, 100`})}
${o({pos:`center()`,obj:JSON.stringify({password:l})})}

${r()}
${i(12)}
${n(l)}

${t(`Update password & go to key`)}
`,f=`
/**
 * A variable stores data
 * 'const' cannot be reassigned, whereas 'let' can be reassigned
 */

const key = get('key')[0]

// password = (current_year + current_level_number) * 31337
let password

key.password = password
`;export{u as hint,a as level,d as prescript,f as script,c as title};