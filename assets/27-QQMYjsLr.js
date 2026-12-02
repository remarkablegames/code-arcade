import{i as e,n as t,r as n}from"./index-CGXoLvQJ.js";import{n as r,r as i,s as a}from"./sprites-BBwFSzAc.js";import{t as o}from"./texts-BNBRxv-Z.js";var s=27,c=`Rejected Promise`,l=`key.promise.catch(...)`,u=btoa(String(Date.now())),d=`
${a()}

${i({pos:`100, 100`})}
${r({pos:`center()`,obj:`{ promise: Promise.reject('${u}') }`})}

${n()}
${e(27)}
${t(u)}

${o(`Catch the Promise`)}

window.isPromise = (value) => value instanceof Promise
`,f=`
/**
 * A Promise produces a value in the future
 * If a Promise failed, it will produce a rejected value
 */

const key = get('key')[0]

// set \`key.password\` to the rejected value of \`key.promise\`
key.promise
`;export{l as hint,s as level,d as prescript,f as script,c as title};