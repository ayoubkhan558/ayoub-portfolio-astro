export async function drawBust(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  if (!gl) return;
  const response = await fetch("/mini-ayoub.mesh");
  if (!response.ok) return;
  const buffer = await response.arrayBuffer();
  const [count, triangles] = new Uint32Array(buffer, 0, 2);
  const program = gl.createProgram()!;
  function shader(type: number, source: string) {
    const shader = gl!.createShader(type)!;
    gl!.shaderSource(shader, source);
    gl!.compileShader(shader);
    gl!.attachShader(program, shader);
  }
  shader(gl.VERTEX_SHADER, `attribute vec3 position,color;
    uniform float pitch; uniform float angle; varying vec3 tint;
    void main(){float c=cos(angle),s=sin(angle);
    vec3 p=vec3(c*position.x+s*position.z,position.y,-s*position.x+c*position.z);
    p.yz=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch))*p.yz; gl_Position=vec4(p.xy*1.82,-p.z,1.0-p.z*.2); tint=color;}`);
  shader(gl.FRAGMENT_SHADER, "precision mediump float; varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  function attribute(name: string, bytes: ArrayBufferView, type: number) {
    gl!.bindBuffer(gl!.ARRAY_BUFFER, gl!.createBuffer());
    gl!.bufferData(gl!.ARRAY_BUFFER, bytes as BufferSource, gl!.STATIC_DRAW);
    const index = gl!.getAttribLocation(program,name);
    gl!.enableVertexAttribArray(index);
    gl!.vertexAttribPointer(index,3,type,true,0,0);
  }
  attribute("position", new Int16Array(buffer,8,count*3),gl.SHORT);
  attribute("color",new Uint8Array(buffer,8+count*6,count*3),gl.UNSIGNED_BYTE);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint8Array(buffer,8+count*9),gl.STATIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  const angle=gl.getUniformLocation(program,"angle");
  const pitch=gl.getUniformLocation(program,"pitch");
  function render(value: number, elevation = 0) {
    gl!.clear(gl!.COLOR_BUFFER_BIT|gl!.DEPTH_BUFFER_BIT);
    gl!.uniform1f(angle,value); gl!.uniform1f(pitch,elevation);
    gl!.drawElements(gl!.TRIANGLES,triangles,gl!.UNSIGNED_SHORT,0);
  }
  render(-.16);
  canvas.hidden=false;
  canvas.previousElementSibling?.setAttribute("hidden","");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let yaw = -.16, tilt = 0, frame = 0;
  function update() {
    frame = 0;
    render(yaw, tilt);
  }
  window.addEventListener("pointermove", event => {
    if (event.pointerType === "touch" || reduced.matches) return;
    yaw = (event.clientX / innerWidth - .5) * 1.25;
    tilt = (event.clientY / innerHeight - .5) * .45;
    if (!frame) frame = requestAnimationFrame(update);
  }, {passive:true});
  document.documentElement.addEventListener("pointerleave", () => {
    yaw = -.16;
    tilt = 0;
    if (!frame) frame = requestAnimationFrame(update);
  });
}
