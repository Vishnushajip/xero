import { CanvasTexture, ExtrudeGeometry, Shape } from 'three'

export function crystalGeometry() {
  const shape = new Shape()
  // Flat-ended arms and shallow, mirrored notches, in object space.
  const points = [
    [-1, 0.865],
    [-0.31, 0.865],
    [0, 0.595],
    [0.31, 0.865],
    [1, 0.865],
    [1, 0.27],
    [0.69, 0],
    [1, -0.27],
    [1, -0.865],
    [0.31, -0.865],
    [0, -0.595],
    [-0.31, -0.865],
    [-1, -0.865],
    [-1, -0.27],
    [-0.69, 0],
    [-1, 0.27],
  ]
  for (const [i, [x, y]] of points.entries()) {
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  const solid = new ExtrudeGeometry(shape, {
    depth: 0.38,
    bevelSegments: 2,
    bevelSize: 0.021,
    bevelThickness: 0.021,
    steps: 1,
  })
  solid.center()
  return solid
}

export function signage() {
  const canvas = document.createElement('canvas')
  canvas.width = 2048
  canvas.height = 1350
  const ctx = canvas.getContext('2d')!
  ctx.scale(2, 2)
  ctx.fillStyle = 'white'
  ctx.fill(
    new Path2D(
      'M0 0H84L124 36L165 0H249V77L211 112L249 148V225H165L124 189L84 225H0V148L39 112L0 77Z',
    ),
  )
  ctx.fill(new Path2D('M290 0H498V51H346V86H466V139H346V174H498V225H290Z'))
  ctx.fill(
    new Path2D('M538 0H751V139H704L759 225H695L634 139H592V225H538Z M592 51V87H697V51Z'),
    'evenodd',
  )
  ctx.fill(new Path2D('M792 0H1024V225H792Z M843 50V175H973V50Z'), 'evenodd')
  ctx.font = '900 190px Arial'
  ctx.textAlign = 'center'
  ctx.lineWidth = 3
  ctx.strokeStyle = 'white'
  ctx.strokeText('WORKS', 512, 405, 950)
  // The third row is projected onto the curved wall as the services open.
  ctx.font = '1000 218px Arial Black, Arial'
  ctx.lineWidth = 6
  ctx.fillText('SERVICES', 512, 640, 1000)
  ctx.strokeText('SERVICES', 512, 640, 1000)
  const map = new CanvasTexture(canvas)
  return map
}
