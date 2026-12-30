import{i,n,r}from"./index-D-kA6viJ.js";import{n as o,r as e,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=28,c=`Promise methods`,l=`key.promise.then(...).catch(...)`,u=Date.now(),d=`
${s()}

${e({pos:`100, 100`})}
${o({pos:`center()`,obj:`{ promise: randi(2) ? Promise.resolve(${u}) : Promise.reject(${u}) }`})}

${r()}
${i(28)}
${n(u)}

${t(`then or catch`)}
`,f=`
const key = get('key')[0]

// set \`key.password\` to the resolved or rejected value of \`key.promise\`
key.promise
`;export{l as hint,a as level,d as prescript,f as script,c as title};