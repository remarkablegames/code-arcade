import{i,r}from"./index-D-kA6viJ.js";import{i as n,r as e,t}from"./sprites-BBwFSzAc.js";import{t as a}from"./texts-BNBRxv-Z.js";var o=20,s=`Properties`,c=`Edit the body's mass`,l=`
${n()}
${e({pos:`95, 100`})}
${t()}

${r()}
${i(20)}

${a(`Sokoban`)}

const player = get('player')[0]
player.moveTo = () => {}

const map = [
  '###########',
  '###########',
  '##       ##',
  '######## ##',
  '##       ##',
  '###########',
  '##     ####',
  '## ####  ##',
  '##    #  ##',
  '###########',
  '###########',
]

const tileSize = 64

const level = addLevel(map, {
  tileWidth: tileSize,
  tileHeight: tileSize,
  pos: vec2(-tileSize, -tileSize),
  tiles: {
    '#': () => [
      sprite('block'),
      area(),
      body({ mass: 1000 }),
      'block'
    ],
  }
})

onUpdate(() => {
  level.get('block').forEach((block) => {
    if (block.mass < 1) {
      throw new Error('Block mass cannot be less than 1')
    }
  })
})
`,u=`
/**
 * A property is an association between an object key and its value
 */

onCollide('block', 'player', (block) => {
  block.mass = 1000
})
`,d=`
get('exit')[0]?.moveTo(480, 480)
`;export{c as hint,o as level,d as postscript,l as prescript,u as script,s as title};