import { type Vec2 } from 'kaplay'
import k from '../kaplayCtx'
import { GRID_COLOR, GRID_OPACITY } from '../utils/colors'

function drawGridLine(p1: Vec2, p2: Vec2) {
    k.drawLine({
        p1,
        p2,
        width: 6,
        color: k.Color.fromHex(GRID_COLOR),
        opacity: GRID_OPACITY,
    })
}

/**
 *
 * @param n number of cells on each side of the grid
 * @param pos position of the top left of the grid
 * @param cellWidth width of each cell
 */
export default function makeGrid(n: number, pos: Vec2, cellWidth: number) {
    const grid = k.add([k.pos(pos), k.z(-10), 'grid'])

    grid.onDraw(() => {
        drawGridLine(k.vec2(), k.vec2(n * cellWidth, 0))
        drawGridLine(k.vec2(), k.vec2(0, n * cellWidth))
        drawGridLine(
            k.vec2(n * cellWidth, 0),
            k.vec2(n * cellWidth, n * cellWidth)
        )
        drawGridLine(
            k.vec2(0, n * cellWidth),
            k.vec2(n * cellWidth, n * cellWidth)
        )
        for (let i = 1; i < n; i++) {
            drawGridLine(
                k.vec2(i * cellWidth, 0),
                k.vec2(i * cellWidth, n * cellWidth)
            )
            drawGridLine(
                k.vec2(0, i * cellWidth),
                k.vec2(n * cellWidth, i * cellWidth)
            )
        }
    })
}
