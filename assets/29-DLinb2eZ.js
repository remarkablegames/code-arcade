import{i,n,r}from"./index-D-kA6viJ.js";import{n as o,r as e,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=29,c=`Async/await`,l=`Google Async/await`,u=Date.now(),d=`
${s()}

${e({pos:`100, 100`})}
${o({pos:`center()`,obj:`{ promise: randi(2) ? Promise.resolve(${u}) : Promise.reject(${u}) }`})}

${r()}
${i(29)}
${n(u)}

${t(`Bye Bye Bye`)}
`,f=`
/**
 * \`await\` pauses an async function execution and
 * waits for a Promise to resolve before continuing
 */

const key = get('key')[0]

async function main() {
  // password = resolved or rejected value of \`key.promise\`
  let password
  key.password = password
}

main()
`;export{l as hint,a as level,d as prescript,f as script,c as title};