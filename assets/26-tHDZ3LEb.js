import{i as e,n as t,r as n}from"./index-CGXoLvQJ.js";import{n as r,r as i,s as a}from"./sprites-BBwFSzAc.js";import{t as o}from"./texts-BNBRxv-Z.js";var s=26,c=`Fullfilled Promise`,l=`key.promise.then(...)`,u=btoa(String(Date.now())),d=`
${a()}

${i({pos:`100, 100`})}
${r({pos:`center()`,obj:`{ promise: Promise.resolve('${u}') }`})}

${n()}
${e(26)}
${t(u)}

${o(`Pass the Promise`)}
`,f=`
/**
 * A Promise produces a value in the future
 * If a Promise succeeded, it will produce a resolved value
 */

const key = get('key')[0]

// set \`key.password\` to the resolved value of \`key.promise\`
key.promise
`;export{l as hint,s as level,d as prescript,f as script,c as title};