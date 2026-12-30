import type { TexFilter } from 'kaplay'
import k, { isDev } from './kaplayCtx'
import intro from './scenes/intro'
import mainMenu from './scenes/main-menu'

if (isDev) {
    console.log('Starting in dev mode...')
}

const textureOptions = {
    singular: true,
    filter: 'nearest' as TexFilter,
}

const noiseOptions = {
    singular: true,
    filter: 'linear' as TexFilter,
}

// load fonts
k.loadFont('VT323', 'fonts/VT323/VT323-Regular.ttf')

// load textures
await k.loadSprite('movementNoise', 'textures/movement_noise.png', noiseOptions)

await k.loadSprite('fadeNoise', 'textures/fade_noise.png', noiseOptions)

await k.loadSprite(
    'specularNoise1',
    'textures/specular_noise_1.png',
    noiseOptions
)

await k.loadSprite(
    'specularNoise2',
    'textures/specular_noise_2.png',
    noiseOptions
)

await k.loadSprite('caustic', 'textures/caustic_texture.png', textureOptions)

await k.loadSprite(
    'causticHighlight',
    'textures/caustic_texture_highlights.png',
    textureOptions
)

// load shader
k.loadShaderURL('water', null, 'shaders/water.glsl')

// load sounds
k.loadSound('stormy-sea', 'sounds/stormy-sea.wav')

// load scenes
k.scene('main-menu', mainMenu)
k.scene('intro', intro)

// GOTO MENU
k.go('intro')
