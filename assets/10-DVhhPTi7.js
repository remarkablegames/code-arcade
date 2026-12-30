import{i,t}from"./index-D-kA6viJ.js";import{r,t as n}from"./sprites-BBwFSzAc.js";import{t as e}from"./texts-BNBRxv-Z.js";var a=10,o=`Function Expressions`,s=`Use a negative number`,c=`
${r()}
${n({pos:`center().x, 550`})}

${t()}
${i(10)}

${e(`Move me again`)}
`,l=`
/**
 * A function expression can omit the function name
 * to create an anonymous function
 */

const player = get('player')[0]

const movePlayer = function () {
  player.move(0, 0)
}

player.onUpdate(() => movePlayer())
`,u=`
get('player')[0]?.moveTo(width() - 50, 75)
`;export{s as hint,a as level,u as postscript,c as prescript,l as script,o as title};