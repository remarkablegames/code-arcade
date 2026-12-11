import{i as e,n as t,r as n}from"./index-CGXoLvQJ.js";import{n as r,r as i,s as a}from"./sprites-BBwFSzAc.js";import{t as o}from"./texts-BNBRxv-Z.js";var s=12,c=`Variables`,l=(new Date().getFullYear()+12)*31337,u=String(l),d=`
${a()}

${i({pos:`100, 100`})}
${r({pos:`center()`,obj:JSON.stringify({password:l})})}

${n()}
${e(12)}
${t(l)}

${o(`Update password & go to key`)}
`,f=`
/**
 * A variable stores data
 * 'const' cannot be reassigned, whereas 'let' can be reassigned
 */

const key = get('key')[0]

// password = (current_year + current_level_number) * 31337
let password

key.password = password
`;export{u as hint,s as level,d as prescript,f as script,c as title};