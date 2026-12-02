import{i as e,t}from"./index-CGXoLvQJ.js";import{i as n,r,t as i}from"./sprites-BBwFSzAc.js";import{t as a}from"./texts-BNBRxv-Z.js";var o=21,s=`Methods`,c=`Call the methods in a for loop`,l=`
${n()}
${r({pos:`95, 100`})}
${i()}

${t()}
${e(21)}

${a(`Exit the maze`)}

const player = get('player')[0]
player.moveTo = () => {}

const map = [
  '#########',
  '#       #',
  '####### #',
  '#       #',
  '# #######',
  '#       #',
  '####### #',
  '#       #',
  '#########',
]

addLevel(map, {
  tileWidth: 64,
  tileHeight: 64,
  tiles: {
    '#': () => [
      sprite('block'),
      area(),
      body({ isStatic: true }),
    ],
  }
})
`,u=`
/**
 * A method is a function defined within an object
 */

const player = get('player')[0]
const SPEED = 300

player.moveUp = function() { this.move(0, -SPEED) }
player.moveLeft = function() { this.move(-SPEED, 0) }
player.moveDown = function() { this.move(0, SPEED) }
player.moveRight = function() { this.move(SPEED, 0) }

player.moveRight()
`,d=`
get('exit')[0]?.moveTo(95, 480)
`;export{c as hint,o as level,d as postscript,l as prescript,u as script,s as title};