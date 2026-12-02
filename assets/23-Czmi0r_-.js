import{i as e,n as t,r as n}from"./index-CGXoLvQJ.js";import{n as r,r as i,s as a}from"./sprites-BBwFSzAc.js";import{t as o}from"./texts-BNBRxv-Z.js";var s=23,c=`JSON.parse`,l=`console.log(key.json)`,u=btoa(String(Date.now())),d=JSON.stringify({password:u}),f=`
${a()}

${i({pos:`100, 100`})}
${r({pos:`center()`,obj:JSON.stringify({json:d})})}

${n()}
${e(23)}
${t(u)}

${o(`Parse the password`)}
`,p=`
/**
 * JSON.parse() converts string into data
 */

const key = get('key')[0]

// parse the "password" from \`key.json\`
let password

key.password = password
`;export{l as hint,s as level,f as prescript,p as script,c as title};