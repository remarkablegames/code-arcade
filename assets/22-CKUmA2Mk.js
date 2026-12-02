import{i as e,n as t,r as n}from"./index-CGXoLvQJ.js";import{n as r,r as i,s as a}from"./sprites-BBwFSzAc.js";import{t as o}from"./texts-BNBRxv-Z.js";var s=22,c=`JSON.stringify`,l=`{ level: _, year: _ }`,u=JSON.stringify({level:22,year:new Date().getFullYear()}),d=`
${a()}

${i({pos:`100, 100`})}
${r({pos:`center()`,obj:JSON.stringify({password:u})})}

${n()}
${e(22)}
${t(u)}

${o(`Stringify the password`)}
`,f=`
/**
 * JSON.stringify() converts data into a string
 */

const key = get('key')[0]

// password = JSON string of object containing "level" and "year"
let password

key.password = password
`;export{l as hint,s as level,d as prescript,f as script,c as title};