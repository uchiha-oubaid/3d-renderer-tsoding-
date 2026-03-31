const BACKGROUND = "#010100"
const FOREGROUND = "#50FF50"

console.log(game)
game.width = 800
game.height = 800
const ctx = game.getContext("2d");

function clean() {
    ctx.fillStyle = BACKGROUND
    ctx.fillRect(0, 0, game.width, game.height)
}

function coords(p) {
    return {
        x: (p.x + 1)/2*game.width,
        // to flip the y coords
        y: (1 - (p.y + 1)/2)*game.height
    }
}

function screen({x, y, z}) {
    return {
        x: x/z,
        y: y/z
    }
}

function point({x, y}) {
    const s = 20;
    ctx.fillStyle = FOREGROUND
    ctx.fillRect(x - s/2, y - s/2, s, s)
}

const fps = 60
let dz = 1

function translate_z({x, y, z}, dz) {
    return {x, y, z: z + dz}
}

const vs = [
    {x: 0.25, y: 0.25, z: 0.25},
    {x: -0.25, y: 0.25, z: 0.25},
    {x: -0.25, y: -0.25, z: 0.25},
    {x: 0.25, y: -0.25, z: 0.25},

    {x: 0.25, y: 0.25, z: -0.25},
    {x: -0.25, y: 0.25, z: -0.25},
    {x: -0.25, y: -0.25, z: -0.25},
    {x: 0.25, y: -0.25, z: -0.25}
]

const fs = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7]
]

function rotate({x, y, z}, angle) {
    return {
        x: Math.cos(angle)*x - Math.sin(angle)*z,
        y,
        z: Math.sin(angle)*x + Math.cos(angle)*z
    }
}

function drawLine(p1, p2) {
    ctx.strokeStyle = FOREGROUND
    ctx.beginPath()
    ctx.moveTo(p1.x, p1.y)
    ctx.lineTo(p2.x, p2.y)
    ctx.stroke()
}

let angle = 0;

function frame() {
    const dt = 1/fps
    //dz += 1*dt
    angle += Math.PI*dt;
    clean()
//   for (const v of vs) {
//       point(coords(screen(translate_z(rotate(v, angle), dz))))
//   }
    for (const f of fs) {
       for (let i = 0; i < f.length; i++) {
           const a = vs[f[i]];
           const b = vs[f[(i + 1)%f.length]];
           drawLine(
               coords(screen(translate_z(rotate(a, angle), dz))),
               coords(screen(translate_z(rotate(b, angle), dz))))
       }
   }
    setTimeout(frame, 1000/fps)
}
setTimeout(frame, 1000/fps)
