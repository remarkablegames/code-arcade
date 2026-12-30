import{i,n,r}from"./index-D-kA6viJ.js";import{n as o,r as e,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=27,c=`Rejected Promise`,l=`key.promise.catch(...)`,u=btoa(String(Date.now())),d=`
${s()}

${e({pos:`100, 100`})}
${o({pos:`center()`,obj:`{ promise: Promise.reject('${u}') }`})}

${r()}
${i(27)}
${n(u)}

${t(`Catch the Promise`)}

window.isPromise = (value) => value instanceof Promise
`,f=`
/**
 * A Promise produces a value in the future
 * If a Promise failed, it will produce a rejected value
 */

const key = get('key')[0]

// set \`key.password\` to the rejected value of \`key.promise\`
key.promise
`;export{l as hint,a as level,d as prescript,f as script,c as title};