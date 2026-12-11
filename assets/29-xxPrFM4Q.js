import{i as e,n as t,r as n}from"./index-CGXoLvQJ.js";import{n as r,r as i,s as a}from"./sprites-BBwFSzAc.js";import{t as o}from"./texts-BNBRxv-Z.js";var s=29,c=`Async/await`,l=`Google Async/await`,u=Date.now(),d=`
${a()}

${i({pos:`100, 100`})}
${r({pos:`center()`,obj:`{ promise: randi(2) ? Promise.resolve(${u}) : Promise.reject(${u}) }`})}

${n()}
${e(29)}
${t(u)}

${o(`Bye Bye Bye`)}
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
`;export{l as hint,s as level,d as prescript,f as script,c as title};