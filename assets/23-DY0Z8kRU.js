import{i,n,r}from"./index-D-kA6viJ.js";import{n as o,r as e,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=23,c=`JSON.parse`,l=`console.log(key.json)`,u=btoa(String(Date.now())),d=JSON.stringify({password:u}),f=`
${s()}

${e({pos:`100, 100`})}
${o({pos:`center()`,obj:JSON.stringify({json:d})})}

${r()}
${i(23)}
${n(u)}

${t(`Parse the password`)}
`,p=`
/**
 * JSON.parse() converts string into data
 */

const key = get('key')[0]

// parse the "password" from \`key.json\`
let password

key.password = password
`;export{l as hint,a as level,f as prescript,p as script,c as title};