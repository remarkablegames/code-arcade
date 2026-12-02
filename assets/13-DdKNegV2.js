import{i as e,n as t,r as n}from"./index-CGXoLvQJ.js";import{n as r,r as i,s as a}from"./sprites-BBwFSzAc.js";import{t as o}from"./texts-BNBRxv-Z.js";var s=13,c=`Template Literals`,l='"hash": "${hash}"',u=Array(10).fill(void 0).map(()=>`286755fad04869ca523320acce0dc6a4`).join(``),d=`
{
  "level": 13,
  "hash": "${u}"
}
`,f=`
${a()}

${i({pos:`100, 100`})}
${r({pos:`center()`,obj:JSON.stringify({password:d,hash:u})})}

${n()}
${e(13)}
${t(d)}

${o(`Multiline password`)}
`,p=`
/**
 * A template literal allows variables to be interpolated in a string
 */

const key = get('key')[0]

const level = 13
const hash = key.hash

// pass in hash
const password = \`
{
  "level": \${level},
  "hash": ""
}
\`

key.password = password
`;export{l as hint,s as level,f as prescript,p as script,c as title};