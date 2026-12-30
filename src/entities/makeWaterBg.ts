import k from '../kaplayCtx.ts'

function getTexture(name: string) {
    const tex = k.getSprite(name)?.data?.frames[0]?.tex

    if (!tex) {
        throw new Error(`Water texture ${name} is missing or not loaded.`)
    }
    return tex
}

export default function makeWaterBg() {
    const waterBg = k.add([
        k.pos(0, 0),
        k.uvquad(k.width(), k.height()),

        k.shader('water', () => ({
            u_time: k.time(),
            u_resolution: k.vec2(k.width(), k.height()),

            u_caustic: getTexture('caustic'),
            u_causticHighlight: getTexture('causticHighlight'),

            u_movementNoise: getTexture('movementNoise'),
            u_fadeNoise: getTexture('fadeNoise'),
            u_specularNoise1: getTexture('specularNoise1'),
            u_specularNoise2: getTexture('specularNoise2'),
        })),

        k.z(-100),
        'water',
    ])

    return waterBg
}
