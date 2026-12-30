import{i,r}from"./index-D-kA6viJ.js";import{r as n,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=6,o=`Booleans`,e=`What's the opposite of false?`,c=`
${n({pos:`center()`})}
${s()}

${r()}
${i(6)}

${t(`Exit is not truthy`)}
`,l=`
/**
 * A boolean can either be true or false
 */

if (false) {
  add([
    sprite('exit'),
    area(),
    'exit',
  ])
}
`;export{e as hint,a as level,c as prescript,l as script,o as title};