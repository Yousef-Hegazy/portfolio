import * as THREE from "three";

// Reflect long studio softboxes across each polished bevel.
const materialOptions = {
  vertexShader: `
    varying vec3 n;
    varying vec3 pos;
    varying float phase;
    void main(){
      vec4 p = modelViewMatrix * instanceMatrix * vec4(position,1.);
      n = normalMatrix * mat3(instanceMatrix) * normal;
      pos = p.xyz;
      phase = float(gl_InstanceID) * .046;
      gl_Position = projectionMatrix * p;
    }`,
  fragmentShader: `
    uniform vec3 tint;
    varying vec3 n;
    varying vec3 pos;
    varying float phase;
    float stripe(float x,float w) {return exp(-x*x/(w*w));}
    void main(){
      vec3 N = normalize(n);
      vec3 V = normalize(vec3(-pos.xy*.065,1.));
      vec3 R = reflect(-V,N);
      float edge = 1.-abs(dot(V,N));
      float s = R.y + .32*R.x + .16*sin(4.*R.x+phase);
      vec3 violet = mix(vec3(.22,.10,.92),vec3(.62,.32,1.),.5+.5*sin(phase*2.+R.x));
      vec3 color = vec3(.023,.018,.062) + violet*(.15+.48*stripe(s-.36,.4));
      color += vec3(.38,.3,.88)*stripe(s+.65,.24);
      color += vec3(.87,.89,1.)*(stripe(s-.62,.16)+.65*stripe(s+.65,.052));
      color += vec3(.58,.83,1.)*stripe(R.x+.72,.13);
      color += vec3(.97,.62,.98)*stripe(R.x-.85,.08);
      color *= (.74+.26*N.y) * clamp(.83+pos.z*.17,.22,1.);
      color += vec3(.68,.62,1.)*pow(edge,3.);
      gl_FragColor = vec4(color*vec3(1.16,1.13,1.32)*tint,1.);
    }`,
};

export function mountKnot(canvas: HTMLCanvasElement) {
  const frame = canvas.parentElement!;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4,4,4,-4,.1,30);
  camera.position.z = 10;

  const count = 168;
  const profile = [[0,-.063],[.68,-.063],[.733,-.058],[.762,-.04],[.775,0],
    [.762,.04],[.733,.058],[.68,.063],[0,.063]];
  const geometry = new THREE.LatheGeometry(profile.map(([x,y]) => new THREE.Vector2(x,y)),64);
  const tint = new THREE.Vector3(1,1,1);
  const material = new THREE.ShaderMaterial({ ...materialOptions, uniforms: { tint: { value: tint } } });
  const ribs = new THREE.InstancedMesh(geometry, material, count);
  ribs.frustumCulled = false;
  scene.add(ribs);

  function knot(t: number) {
    return new THREE.Vector3(
      Math.sin(t)+2*Math.sin(2*t),
      Math.cos(t)-2*Math.cos(2*t),
      -1.12*Math.sin(3*t)
    );
  }

  const up = new THREE.Vector3(0,1,0);
  const layers = Array.from({length: count}, (_,i) => {
    const t = i/count * Math.PI*2;
    const tangent = knot(t+.001).sub(knot(t-.001)).normalize();
    const rotation = new THREE.Quaternion().setFromUnitVectors(up,tangent);
    const end = new THREE.Vector3(2.78*Math.cos(t),2.78*Math.sin(t),.45*Math.sin(5*t));
    const axis = new THREE.Vector3(-2.78*Math.sin(t),2.78*Math.cos(t),2.25*Math.cos(5*t)).normalize();
    const finish = new THREE.Quaternion().setFromUnitVectors(up,axis);
    return { start:knot(t), rotation, end, finish };
  });

  const temp = new THREE.Object3D();
  let x = 0, y = 0, targetX = 0, targetY = 0, last = -1;
  let visible = false, time = 0, previous = 0;
  let p = 0, spin = 0, goal = 0;
  const targetTint = new THREE.Vector3();
  function chooseProject() {
    const id = frame.dataset.project;
    goal = id ? goal+Math.PI*.8 : 0;
    if (id === "iscope") targetTint.set(.65,1.7,1.12);
    else if (id === "onekit") targetTint.set(1.65,.87,1.06);
    else if (id) targetTint.set(.62,1.95,.69);
    else targetTint.set(1,1,1);
    if (reduce.matches && visible) draw(performance.now());
  }
  chooseProject();
  const selection = new MutationObserver(chooseProject);
  selection.observe(frame,{ attributes:true, attributeFilter:["data-project"] });
  function draw(now: number) {
    const dt = Math.min(.05,(now-previous)/1000);
    previous = now;
    const still = reduce.matches;
    const target = goal ? 1 : 0;
    p = still || Math.abs(target-p)<.001 ? target : THREE.MathUtils.damp(p,target,6,dt);
    spin = still ? 0 : THREE.MathUtils.damp(spin,goal,5,dt);
    tint.lerp(targetTint,still ? 1 : 1-Math.exp(-6*dt));
    if (last !== p) {
      layers.forEach(({start,rotation,end,finish}, i) => {
        const mix = THREE.MathUtils.smoothstep(p, i/count*.22,.76+i/count*.22);
        temp.position.lerpVectors(start,end,mix);
        temp.position.multiplyScalar(1+.24*Math.sin(Math.PI*mix));
        temp.quaternion.slerpQuaternions(rotation,finish,mix);
        temp.updateMatrix();
        ribs.setMatrixAt(i,temp.matrix);
      });
      ribs.instanceMatrix.needsUpdate = true;
      last = p;
    }
    time = still ? 0 : time+dt;
    x = still ? 0 : THREE.MathUtils.damp(x,targetX,5,dt);
    y = still ? 0 : THREE.MathUtils.damp(y,targetY,5,dt);
    ribs.rotation.set((.24+y+.22*Math.sin(time*.66))*(1-.85*p),
      (x+.32*Math.sin(time*.52))*(1-.85*p)+Math.sin(p*Math.PI)*1.4,
      .38+.24*Math.sin(time*.42)+spin);
    ribs.position.y = .24*(1-p)+.09*Math.sin(time*1.2);
    renderer.render(scene,camera);
    frame.style.setProperty("--turn", (p*92+x*20)+"deg");
    frame.style.setProperty("--lift", (-p*42+y*24)+"px");
    if (!canvas.dataset.ready) canvas.dataset.ready = "true";
  }
  function resize() {
    const {clientWidth:w,clientHeight:h} = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
    renderer.setSize(w,h,false);
    const span = 3.95/Math.min(w,h);
    camera.left = -(camera.right = w*span);
    camera.bottom = -(camera.top = h*span);
    camera.updateProjectionMatrix();
    draw(performance.now());
  }
  function motion() {
    renderer.setAnimationLoop(visible && !reduce.matches ? draw : null);
    if (visible) draw(performance.now());
  }
  function pointer(e: PointerEvent) {
    targetX = (e.clientX/innerWidth-.5)*1.6;
    targetY = (e.clientY/innerHeight-.5)*1.1;
  }
  const size = new ResizeObserver(resize);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    motion();
  });
  size.observe(canvas);
  view.observe(canvas);
  reduce.addEventListener("change",motion);
  window.addEventListener("pointermove",pointer);
  return () => {
    size.disconnect();
    selection.disconnect();
    view.disconnect();
    window.removeEventListener("pointermove",pointer);
    reduce.removeEventListener("change",motion);
    renderer.setAnimationLoop(null);
    ribs.dispose();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
