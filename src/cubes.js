// Full-screen transition: the screen divides into cubes, each turns a quarter to the left or the
// right at a random moment, and the face that comes round carries the next screen.
// `from` and `to` are full-screen elements; every cube gets its own slice of a copy of each.
// The layer is added to `host` (the open dialog, so it sits above everything) and removed at the end.
export function cubeFlip(host, from, to, { cols = 8, duration = 700, spread = 500 } = {}) {
    const width = window.innerWidth
    const height = window.innerHeight
    const size = Math.ceil(width / cols)
    const rows = Math.ceil(height / size)

    const layer = document.createElement('div')
    layer.className = 'cubes'
    layer.inert = true
    layer.setAttribute('aria-hidden', 'true')

    const face = (node, x, y, side) => {
        const el = document.createElement('div')
        el.className = `cube-face ${side}`
        const copy = node.cloneNode(true)
        copy.querySelectorAll('[id]').forEach((child) => child.removeAttribute('id'))
        copy.querySelector('.options')?.remove() // the dev playground bar
        Object.assign(copy.style, {
            position: 'absolute',
            left: `${-x}px`,
            top: `${-y}px`,
            width: `${width}px`,
            height: `${height}px`,
            margin: 0,
        })
        el.append(copy)
        return el
    }

    const animations = []
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            const [x, y] = [col * size, row * size]
            const turn = Math.random() < 0.5 ? 'right' : 'left'
            const tile = document.createElement('div')
            tile.className = 'cube-tile'
            Object.assign(tile.style, {
                left: `${x}px`,
                top: `${y}px`,
                width: `${size}px`,
                height: `${size}px`,
            })
            const cube = document.createElement('div')
            cube.className = 'cube'
            cube.style.setProperty('--half', `${size / 2}px`)
            cube.append(face(from, x, y, 'front'), face(to, x, y, turn))
            tile.append(cube)
            layer.append(tile)

            const back = `translateZ(${-size / 2}px)`
            animations.push([
                cube,
                [
                    { transform: `${back} rotateY(0deg)` },
                    { transform: `${back} rotateY(${turn === 'right' ? -90 : 90}deg)` },
                ],
                {
                    duration,
                    delay: Math.random() * spread,
                    easing: 'cubic-bezier(0.7, 0, 0.2, 1)',
                    fill: 'both',
                },
            ])
        }
    }

    host.append(layer)
    const running = animations.map(([cube, frames, timing]) => cube.animate(frames, timing))
    return Promise.all(running.map((animation) => animation.finished)).then(() => layer.remove())
}
