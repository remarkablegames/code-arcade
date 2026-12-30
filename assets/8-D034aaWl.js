import{i,t}from"./index-D-kA6viJ.js";import{r,t as n}from"./sprites-BBwFSzAc.js";import{t as e}from"./texts-BNBRxv-Z.js";var a=8,o=`Objects`,s=`Change the coordinates`,c=`
${r()}
${n({pos:`550, 550`})}

${t()}
${i(8)}

${e(`Reposition me`)}
`,l=`
/**
 * An object is a collection of properties (key-value pairs)
 */

const coordinates = {
  x: 50,
  y: 75,
}

const player = get('player')[0]
player.pos.x = coordinates.x
player.pos.y = coordinates.y
`;export{s as hint,a as level,c as prescript,l as script,o as title};