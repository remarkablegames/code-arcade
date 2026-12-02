import{i as e,n as t,r as n}from"./index-CGXoLvQJ.js";import{n as r,r as i,s as a}from"./sprites-BBwFSzAc.js";import{t as o}from"./texts-BNBRxv-Z.js";var s=28,c=`Promise methods`,l=`key.promise.then(...).catch(...)`,u=Date.now(),d=`
${a()}

${i({pos:`100, 100`})}
${r({pos:`center()`,obj:`{ promise: randi(2) ? Promise.resolve(${u}) : Promise.reject(${u}) }`})}

${n()}
${e(28)}
${t(u)}

${o(`then or catch`)}
`,f=`
const key = get('key')[0]

// set \`key.password\` to the resolved or rejected value of \`key.promise\`
key.promise
`;export{l as hint,s as level,d as prescript,f as script,c as title};