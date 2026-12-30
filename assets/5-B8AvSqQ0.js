import{i,r}from"./index-D-kA6viJ.js";import{r as n,s}from"./sprites-BBwFSzAc.js";import{t}from"./texts-BNBRxv-Z.js";var a=5,o=`Numbers`,e=`Change the coordinates`,c=`
${n({pos:`500, 500`})}
${s()}

${r()}
${i(5)}

${t(`Exit not in view?`)}
`,l=`
/**
 * A number represents floating-point digits like 42 or -13.37
 */

add([
  sprite('exit'),
  area(),
  'exit',
  pos(-9999, -9999),
])
`;export{e as hint,a as level,c as prescript,l as script,o as title};