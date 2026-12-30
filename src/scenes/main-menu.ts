import k from '../kaplayCtx'
import { DEFAULT_FONT } from '../utils/fonts'
import { fadeAudioIn } from '../utils/audio'
import makeWaterBg from '../entities/makeWaterBg'

export default function mainMenu() {
    // sfx
    const waterSfx = k.play('stormy-sea', {
        volume: 0,
        loop: true,
        speed: 0.7,
        detune: -50,
    })
    fadeAudioIn(waterSfx, 0.4, 0.5)

    // title
    k.add([
        k.text('BATTLESHIP', {
            font: DEFAULT_FONT,
            size: 128,
            transform: (idx: number) => ({
                pos: k.vec2(0, Math.sin(k.time() * 4 + idx * 0.5)),
                angle: Math.cos(k.time() * 4 + idx * 0.5),
            }),
        }),
        k.pos(k.center().x, 150),
        k.anchor('center'),
    ])

    makeWaterBg()
}
