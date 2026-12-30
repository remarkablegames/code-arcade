import{i,n,r}from"./index-D-kA6viJ.js";import{n as o,r as e,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=13,c=`Template Literals`,l='"hash": "${hash}"',u=Array(10).fill(void 0).map(()=>`286755fad04869ca523320acce0dc6a4`).join(``),d=`
{
  "level": 13,
  "hash": "${u}"
}
`,f=`
${s()}

${e({pos:`100, 100`})}
${o({pos:`center()`,obj:JSON.stringify({password:d,hash:u})})}

${r()}
${i(13)}
${n(d)}

${t(`Multiline password`)}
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
`;export{l as hint,a as level,f as prescript,p as script,c as title};