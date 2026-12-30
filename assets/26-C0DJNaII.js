import{i,n,r}from"./index-D-kA6viJ.js";import{n as o,r as e,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=26,c=`Fullfilled Promise`,l=`key.promise.then(...)`,u=btoa(String(Date.now())),d=`
${s()}

${e({pos:`100, 100`})}
${o({pos:`center()`,obj:`{ promise: Promise.resolve('${u}') }`})}

${r()}
${i(26)}
${n(u)}

${t(`Pass the Promise`)}
`,f=`
/**
 * A Promise produces a value in the future
 * If a Promise succeeded, it will produce a resolved value
 */

const key = get('key')[0]

// set \`key.password\` to the resolved value of \`key.promise\`
key.promise
`;export{l as hint,a as level,d as prescript,f as script,c as title};