import {
  Color,
  Mesh,
  OrthographicCamera,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three'
import backdrop from './backdrop.frag?raw'
import crystal from './crystal.frag?raw'
import { crystalGeometry, signage } from './geometry'
import { smooth, galleryIndex } from '../timeline'
import { projects } from '../content'

export type SceneFrame = { progress: number; time: number; x: number; y: number; reduced: boolean }

const flatVertex = 'void main(){gl_Position = vec4(position.xy,0.,1.);}'
const crystalVertex = `
varying vec3 face;
varying vec3 point;
void main(){
  face=normalMatrix*normal;
  point=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`

export function createScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: false,
    antialias: true,
    powerPreference: 'high-performance',
  })
  const target = new WebGLRenderTarget(1, 1, { depthBuffer: false })
  const screen = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const camera = new PerspectiveCamera(28, 1, 0.1, 25)
  const stage = new Scene()
  const plane = new PlaneGeometry(2, 2)
  const map = signage()
  const u = {
    resolution: { value: new Vector2() },
    pointer: { value: new Vector2() },
    time: { value: 0 },
    scroll: { value: 0 },
    title: { value: 1 },
    works: { value: 0 },
    services: { value: 0 },
    lift: { value: 0 },
    lettering: { value: map },
    tone: { value: new Color(0.02, 0.13, 0.19) },
  }
  const wall = new Mesh(
    plane,
    new ShaderMaterial({ vertexShader: flatVertex, fragmentShader: backdrop, uniforms: u }),
  )
  const background = new Mesh(
    plane,
    new ShaderMaterial({
      vertexShader: flatVertex,
      fragmentShader: `uniform sampler2D room; uniform vec2 resolution;
      void main(){gl_FragColor = texture2D(room,gl_FragCoord.xy/resolution);}`,
      depthTest: false,
      depthWrite: false,
      uniforms: { room: { value: target.texture }, resolution: u.resolution },
    }),
  )
  background.renderOrder = -1
  background.frustumCulled = false
  const x = new Mesh(
    crystalGeometry(),
    new ShaderMaterial({
      vertexShader: crystalVertex,
      fragmentShader: crystal,
      uniforms: { ...u, room: { value: target.texture } },
    }),
  )
  stage.add(background, x)

  function resize(w: number, h: number) {
    const scale = Math.min(devicePixelRatio, 1.65, Math.sqrt(2000000 / (w * h)))
    renderer.setSize(Math.round(w * scale), Math.round(h * scale), false)
    renderer.getDrawingBufferSize(u.resolution.value)
    target.setSize(canvas.width, canvas.height)
    camera.aspect = w / h
    camera.position.z = 0.21 + 5.24 / Math.min(1, camera.aspect / 0.835)
    camera.updateProjectionMatrix()
    u.lift.value = w < 600 && h < 720 ? 0.1 * (1 - smooth(h, 560, 720)) : 0
  }
  const ice = new Color(0.04, 0.18, 0.22)
  const tints = projects.map((p) => new Color(p.color))
  function render({ progress: p, time, x: mx, y: my, reduced }: SceneFrame) {
    u.time.value = time
    u.pointer.value.set(mx, my)
    u.scroll.value = p
    u.title.value = 1 - smooth(p, 0.085, 0.24)
    x.position.y = -0.055 + u.lift.value * u.title.value * 2.5
    u.works.value = smooth(p, 0.48, 1.15) * (1 - smooth(p, 9.4, 10.4))
    u.services.value = smooth(p, 17.65, 19.45)
    const index = galleryIndex(p)
    const left = Math.floor(index)
    u.tone.value
      .lerpColors(tints[left], tints[Math.ceil(index)], index - left)
      .lerp(ice, 1 - smooth(p, 2.5, 3.65) * (1 - smooth(p, 9.2, 10.3)))
    const spin = p <= 1.3 ? p * 1.94 : 2.522 + (p - 1.3) * 0.72
    const stop = smooth(p, 9.12, 10.6)
    x.rotation.set(
      reduced ? 0 : 0.012 * Math.sin(time * 0.47) + my * 0.135,
      reduced
        ? 0
        : -(spin * (1 - stop) + Math.PI * 3 * stop) + 0.018 * Math.sin(time * 0.56) + mx * 0.2,
      0,
    )
    x.scale.setScalar(
      1 -
        0.16 * smooth(p, 1, 3) +
        (0.05 + 0.54 * Math.max(0, 1 - camera.aspect)) * smooth(p, 9.5, 10.65),
    )
    x.visible = p < 11.35
    renderer.setRenderTarget(target)
    renderer.render(wall, screen)
    renderer.setRenderTarget(null)
    renderer.render(stage, camera)
  }

  return {
    resize,
    render,
    dispose() {
      for (const mesh of [wall, background, x]) mesh.material.dispose()
      x.geometry.dispose()
      plane.dispose()
      map.dispose()
      target.dispose()
      renderer.dispose()
    },
  }
}
