import{i,t}from"./index-D-kA6viJ.js";import{r,t as n}from"./sprites-BBwFSzAc.js";import{t as e}from"./texts-BNBRxv-Z.js";var a=9,o=`Functions`,s=`Edit the values in player.move(...)`,c=`
${r()}
${n({pos:`center().x, 550`})}

${t()}
${i(9)}

${e(`Move me`)}
`,l=`
/**
 * A function is a block of code designed to perform a task
 */

const player = get('player')[0]

function movePlayer() {
  player.move(0, 0)
}

player.onUpdate(() => movePlayer())
`,u=`
get('player')[0]?.moveTo(50, 75)
`;export{s as hint,a as level,u as postscript,c as prescript,l as script,o as title};