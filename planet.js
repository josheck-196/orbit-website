// Turning planets for the web page, drawn like in the app: the same shader
// as shaders/planet.frag, here in WebGL. It wraps a flat map around a ball
// and adds day and night, the thin air at the edge and Saturn's ring.

const PLANETS = {
  earth: { map: 'img/earth.jpg', clouds: 'img/earth_clouds.jpg', glow: '#7fb2ff', glowSize: 0.12, seconds: 80 },
  mercury: { map: 'img/mercury.jpg', glow: '#b0a89e', glowSize: 0.04, seconds: 90 },
  venus: { map: 'img/venus.jpg', glow: '#f5d7a1', glowSize: 0.12, seconds: 120 },
  moon: { map: 'img/moon.jpg', glow: '#c8c8c8', glowSize: 0.03, seconds: 90 },
  mars: { map: 'img/mars.jpg', glow: '#ff9a6b', glowSize: 0.06, seconds: 80 },
  jupiter: { map: 'img/jupiter.jpg', glow: '#f2c79a', glowSize: 0.06, seconds: 50 },
  saturn: { map: 'img/saturn.jpg', glow: '#f0d49a', glowSize: 0.05, seconds: 80, ring: [1.25, 2.3] },
  uranus: { map: 'img/uranus.jpg', glow: '#9fe3ec', glowSize: 0.1, seconds: 70 },
  neptune: { map: 'img/neptune.jpg', glow: '#6f8fff', glowSize: 0.1, seconds: 70 },
  sun: { map: 'img/sun.jpg', glow: '#ffa235', glowSize: 0.45, seconds: 40, isSun: true },
};

/** How much wider than the ball the picture is, with glow or ring. */
function reachOf(name) {
  const p = PLANETS[name];
  return Math.max(1 + p.glowSize, p.ring ? p.ring[1] * 1.02 : 0);
}

const VERTEX = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;

const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uSize;
uniform float uTurn;
uniform float uCloudTurn;
uniform float uHasClouds;
uniform vec3 uGlow;
uniform float uGlowSize;
uniform float uIsSun;
uniform float uRingInner;
uniform float uRingOuter;
uniform float uNight;
uniform vec3 uLight;
uniform sampler2D uSurface;
uniform sampler2D uClouds;
uniform sampler2D uRing;

out vec4 fragColor;

const float PI = 3.14159265;
const float RING_TILT = 0.38;
const float RING_ROLL = -0.32;

// Reads the map at u (any number, it wraps around). The steps are taken
// from u before wrapping, so there is no seam where the map's ends meet.
vec3 wrapped(sampler2D map, float u, float v) {
  vec2 smooth_ = vec2(u, v);
  return textureGrad(map, vec2(fract(u), v), dFdx(smooth_), dFdy(smooth_)).rgb;
}

void main() {
  float reach = max(1.0 + uGlowSize, uRingOuter * 1.02);
  float radius = min(uSize.x, uSize.y) * 0.5 / reach;
  // In planet radii, y pointing up (WebGL counts pixels from below).
  vec2 p = (gl_FragCoord.xy - uSize * 0.5) / radius;
  float r = length(p);
  vec3 light = normalize(uLight);

  // Glow around the ball, brighter on the sunny side.
  float fade = clamp(1.0 - (r - 1.0) / uGlowSize, 0.0, 1.0);
  float sunny = uIsSun > 0.5 ? 1.0 : 0.35 + 0.65 * max(dot(normalize(vec3(p, 0.0)), light), 0.0);
  float glowAlpha = fade * fade * (uIsSun > 0.5 ? 0.9 : 0.55) * sunny;
  vec4 result = vec4(uGlow * glowAlpha, glowAlpha);

  // The point on the ball (outside it: its edge, so the map reads stay smooth).
  vec3 n = r < 1.0 ? vec3(p, sqrt(1.0 - r * r)) : vec3(p / r, 0.0);
  float lon = atan(n.x, n.z);
  float lat = asin(clamp(n.y, -1.0, 1.0));
  float u = lon / (2.0 * PI) + 0.5 - uTurn;
  float v = 0.5 - lat / PI;
  vec3 color = wrapped(uSurface, u, v);
  if (uHasClouds > 0.5) {
    color = mix(color, vec3(1.0), wrapped(uClouds, u + uTurn - uCloudTurn, v).r * 0.85);
  }
  float edge = pow(1.0 - n.z, 3.0);
  if (uIsSun > 0.5) {
    color = color * (0.85 + 0.45 * n.z) + uGlow * edge * 0.8;
  } else {
    float day = max(dot(n, light), 0.0);
    color *= uNight + (1.1 - uNight) * smoothstep(-0.05, 0.6, day);
    color += uGlow * edge * (0.25 + 0.75 * day);
  }
  if (r < 1.0) {
    float alpha = clamp((1.0 - r) * radius, 0.0, 1.0);
    result = vec4(color, 1.0) * alpha + result * (1.0 - alpha);
  }

  if (uRingOuter > 0.0) {
    float c = cos(-RING_ROLL);
    float s = sin(-RING_ROLL);
    vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
    float depth = -q.y / sin(RING_TILT);
    float d = length(vec2(q.x, depth));
    float t = (d - uRingInner) / (uRingOuter - uRingInner);
    if (t >= 0.0 && t <= 1.0) {
      float ringZ = depth * cos(RING_TILT);
      bool hidden = r < 1.0 && ringZ < sqrt(1.0 - r * r);
      if (!hidden) {
        vec4 ring = texture(uRing, vec2(t, 0.5));
        ring.rgb *= uGlow;
        float lit = 0.55 + 0.45 * clamp(q.x * 0.5 + 0.5, 0.0, 1.0);
        float a = ring.a * 0.95;
        result = vec4(ring.rgb * lit * a + result.rgb * (1.0 - a), a + result.a * (1.0 - a));
      }
    }
  }
  fragColor = result;
}`;

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const imageCache = new Map();
const loadImage = (src) => {
  if (!imageCache.has(src)) {
    imageCache.set(src, new Promise((done, fail) => {
      const img = new Image();
      img.onload = () => done(img);
      img.onerror = fail;
      img.src = src;
    }));
  }
  return imageCache.get(src);
};

// Phones allow only a few WebGL canvases at once and drop the oldest when
// there are more. So all planets share one hidden WebGL canvas: it paints a
// planet, and the picture is copied onto that planet's own canvas.
const shared = { canvas: document.createElement('canvas'), gl: null, at: null, textures: new Map() };

/** Sets up the shared canvas once: shader, two triangles, uniform names. */
function sharedGl() {
  if (shared.gl && !shared.gl.isContextLost()) return shared.gl;
  const gl = shared.canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);

  // Two triangles that cover the whole picture.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.uniform1i(gl.getUniformLocation(program, 'uSurface'), 0);
  gl.uniform1i(gl.getUniformLocation(program, 'uClouds'), 1);
  gl.uniform1i(gl.getUniformLocation(program, 'uRing'), 2);

  shared.gl = gl;
  shared.at = (n) => gl.getUniformLocation(program, n);
  // A new context knows none of the old textures.
  shared.textures.clear();
  return gl;
}

/** One map as a texture of the shared canvas, made only once. */
function textureOf(img, repeat) {
  const gl = shared.gl;
  if (!shared.textures.has(img)) {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    shared.textures.set(img, texture);
  }
  return shared.textures.get(img);
}

/**
 * Draws planet [name] into [canvas]. Returns draw(seconds), which turns it
 * to that moment; the page calls it every frame while the planet shows.
 */
function makePlanet(canvas, name, { light = [0.75, -0.35, 0.55], night = 0.04 } = {}) {
  const planet = PLANETS[name];
  const picture = canvas.getContext('2d');
  let maps = null;

  Promise.all([
    loadImage(planet.map),
    planet.clouds ? loadImage(planet.clouds) : null,
    planet.ring ? loadImage('img/saturn_ring.png') : null,
  ]).then(([map, clouds, ring]) => {
    maps = { map, clouds: clouds || map, ring: ring || map };
    draw(performance.now() / 1000);
  });

  // The canvas has as many pixels as the screen shows, up to twice as many.
  const fit = () => {
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
  };
  new ResizeObserver(() => { fit(); draw(performance.now() / 1000); }).observe(canvas);
  fit();

  function draw(seconds) {
    const gl = maps && canvas.width > 0 ? sharedGl() : null;
    if (!gl) return;
    const { width, height } = canvas;
    // The shared canvas only ever grows; each planet uses its lower left.
    if (shared.canvas.width < width) shared.canvas.width = width;
    if (shared.canvas.height < height) shared.canvas.height = height;

    const at = shared.at;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(at('uSize'), width, height);
    gl.uniform1f(at('uTurn'), seconds / planet.seconds);
    gl.uniform1f(at('uCloudTurn'), seconds / planet.seconds * 1.15);
    gl.uniform3fv(at('uGlow'), rgb(planet.glow));
    gl.uniform1f(at('uGlowSize'), planet.glowSize);
    gl.uniform1f(at('uIsSun'), planet.isSun ? 1 : 0);
    gl.uniform1f(at('uRingInner'), planet.ring ? planet.ring[0] : 0);
    gl.uniform1f(at('uRingOuter'), planet.ring ? planet.ring[1] : 0);
    gl.uniform1f(at('uHasClouds'), planet.clouds ? 1 : 0);
    gl.uniform1f(at('uNight'), night);
    gl.uniform3fv(at('uLight'), light);
    [maps.map, maps.clouds, maps.ring].forEach((img, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, textureOf(img, unit < 2));
    });
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // Copy the painted part (WebGL starts at the bottom) onto the planet.
    picture.clearRect(0, 0, width, height);
    picture.drawImage(shared.canvas, 0, shared.canvas.height - height, width, height, 0, 0, width, height);
  }
  return draw;
}
