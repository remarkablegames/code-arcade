import{i,n,r}from"./index-D-kA6viJ.js";import{n as o,r as e,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=22,c=`JSON.stringify`,l=`{ level: _, year: _ }`,u=JSON.stringify({level:22,year:new Date().getFullYear()}),d=`
${s()}

${e({pos:`100, 100`})}
${o({pos:`center()`,obj:JSON.stringify({password:u})})}

${r()}
${i(22)}
${n(u)}

${t(`Stringify the password`)}
`,f=`
/**
 * JSON.stringify() converts data into a string
 */

const key = get('key')[0]

// password = JSON string of object containing "level" and "year"
let password

key.password = password
`;export{l as hint,a as level,d as prescript,f as script,c as title};