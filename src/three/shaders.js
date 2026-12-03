export const vertex = /* glsl */ `
varying vec2 vUv; varying vec3 vPos; varying vec3 vN; varying vec3 vView; varying vec3 vWN;
void main(){
  vUv = uv; vPos = position;
  vN = normalize(normalMatrix * normal);
  vWN = normalize(mat3(modelMatrix) * normal);
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const common = /* glsl */ `
uniform float uTime; uniform vec3 uLight;
varying vec2 vUv; varying vec3 vPos; varying vec3 vN; varying vec3 vView; varying vec3 vWN;
float hash(vec3 p){ p = fract(p*0.3183099+vec3(.1,.2,.3)); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x), mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x), mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float v=0.0,a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }
vec3 spin(vec3 p,float a){ float c=cos(a),s=sin(a); return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z); }
vec3 lit(vec3 col){ float d = max(dot(vWN, normalize(uLight)),0.0); return col*(0.10 + 1.15*d); }
`;

const frag = (body) => common + `void main(){ vec3 p = normalize(vPos); vec3 col; ${body} gl_FragColor = vec4(col,1.0); }`;

export const surfaces = {
  earth: common + `uniform sampler2D uMap;
  void main(){
    vec3 base = texture2D(uMap, vUv).rgb;
    float c = smoothstep(0.52,0.78, fbm(spin(normalize(vPos), uTime*0.025)*3.4 + vec3(0.0,uTime*0.004,0.0)));
    gl_FragColor = vec4(lit(mix(base*1.2, vec3(1.0), c*0.7)),1.0);
  }`,
  jupiter: frag(`
    vec3 q = spin(p, uTime*0.06);
    float turb = fbm(q*vec3(3.0,9.0,3.0)+vec3(uTime*0.03,0.0,0.0));
    float y = p.y + (turb-0.5)*0.16;
    float b = sin(y*19.0)*0.5+0.5; float b2 = sin(y*43.0+1.7)*0.5+0.5;
    col = mix(vec3(0.58,0.36,0.24), vec3(0.93,0.84,0.69), smoothstep(0.2,0.8,b));
    col = mix(col, vec3(0.76,0.55,0.38), b2*0.4);
    col = mix(col, vec3(0.45,0.38,0.38), smoothstep(0.6,0.95,abs(p.y)));
    // Great Red Spot: sways across the visible face while the storm itself rotates.
    float a = sin(uTime*0.1)*0.9;
    vec3 c = normalize(vec3(sin(a)*0.92,-0.36,cos(a)*0.92));
    vec3 t = normalize(cross(vec3(0,1,0),c)); vec3 u = cross(c,t);
    vec2 l = vec2(dot(p,t)/0.27, dot(p,u)/0.16);
    float r = length(l);
    if(dot(p,c)>0.0 && r<1.25){
      float ang = atan(l.y,l.x) + (1.3-r)*4.0 - uTime*1.1;
      float sw = fbm(vec3(cos(ang)*r*3.0, sin(ang)*r*3.0, 1.0));
      vec3 spot = mix(vec3(0.62,0.16,0.09), vec3(0.93,0.52,0.32), sw);
      col = mix(spot, col, smoothstep(0.75,1.2,r));
    }
    col = lit(col);`),
  saturn: frag(`
    float y = p.y + (fbm(spin(p,uTime*0.05)*4.0)-0.5)*0.05;
    col = mix(vec3(0.78,0.62,0.40), vec3(0.96,0.88,0.66), sin(y*24.0)*0.5+0.5);
    col = mix(col, vec3(0.62,0.54,0.46), smoothstep(0.65,0.95,abs(p.y)));
    col = lit(col);`),
  mars: frag(`
    vec3 q = spin(p, uTime*0.05);
    float n = fbm(q*3.0); float cr = fbm(q*11.0);
    col = mix(vec3(0.45,0.15,0.07), vec3(0.86,0.42,0.20), smoothstep(0.3,0.7,n));
    col *= 0.78 + 0.45*smoothstep(0.3,0.65,cr);
    col = mix(col, vec3(0.95,0.92,0.9), smoothstep(0.88,0.95,abs(p.y)+n*0.08));
    col = lit(col);`),
  neptune: frag(`
    vec3 q = spin(p, uTime*0.09);
    float n = fbm(q*vec3(2.0,7.0,2.0));
    col = mix(vec3(0.05,0.15,0.55), vec3(0.16,0.48,0.90), n + sin(p.y*7.0)*0.12);
    float streak = smoothstep(0.60,0.76, fbm(spin(p,uTime*0.22)*vec3(2.5,12.0,2.5)));
    col = mix(col, vec3(0.78,0.92,1.0), streak*0.65);
    col = lit(col);`),
  venus: frag(`
    vec3 q = spin(p, -uTime*0.045);
    vec3 w = vec3(fbm(q*2.0+uTime*0.03), fbm(q*2.0+4.0), fbm(q*2.0+8.0));
    float n = fbm(q*vec3(1.5,4.0,1.5)+w*1.8);
    col = mix(vec3(0.72,0.40,0.09), vec3(1.0,0.86,0.52), smoothstep(0.3,0.75,n));
    col = lit(col) + vec3(0.12,0.07,0.0);`),
  uranus: frag(`
    float n = fbm(spin(p,uTime*0.04)*vec3(1.5,5.0,1.5));
    col = mix(vec3(0.36,0.72,0.76), vec3(0.70,0.94,0.93), n*0.7 + sin(p.y*9.0)*0.07);
    col = lit(col);`),
  sun: frag(`
    vec3 q = spin(p, uTime*0.04);
    float n = fbm(q*4.0 + vec3(uTime*0.12));
    float g = fbm(q*14.0 - vec3(uTime*0.3));
    col = mix(vec3(0.85,0.22,0.0), vec3(1.0,0.66,0.08), smoothstep(0.3,0.7,n));
    col += vec3(1.0,0.85,0.4)*smoothstep(0.55,0.8,g)*0.6;
    col += vec3(1.0,0.45,0.1)*pow(1.0-max(dot(vN,vView),0.0),2.0);`),
  moon: frag(`col = lit(vec3(0.62,0.60,0.58)*(0.6+0.7*fbm(p*6.0)));`),
};

export const atmosphere = /* glsl */ `
uniform vec3 uColor; uniform float uTime; uniform float uPower;
varying vec3 vN; varying vec3 vView;
void main(){
  float d = abs(dot(vN, vView));
  float glow = pow(d, uPower) * (0.92 + 0.08*sin(uTime*1.6));
  gl_FragColor = vec4(uColor, glow);
}`;

export const corona = common + `
void main(){
  vec2 p = (vUv-0.5)*2.0; float r = length(p); float a = atan(p.y,p.x);
  float n = fbm(vec3(cos(a)*3.0, sin(a)*3.0, r*3.0 - uTime*0.5));
  float flare = pow(fbm(vec3(cos(a)*6.0+uTime*0.15, sin(a)*6.0, uTime*0.2)),4.0)*3.0;
  float edge = 0.585;
  float g = exp(-(r-edge)*max(7.5 - flare*4.5, 2.0)) * (0.55+n*0.8);
  g *= smoothstep(edge-0.06,edge,r) * (1.0-smoothstep(0.75,1.0,r));
  gl_FragColor = vec4(mix(vec3(1.0,0.28,0.02),vec3(1.0,0.75,0.25),g), clamp(g,0.0,1.0));
}`;

export const ring = /* glsl */ `
uniform float uTime; uniform float uInner; uniform float uOuter;
varying vec3 vPos;
float h(float n){ return fract(sin(n)*43758.5453); }
void main(){
  float r = (length(vPos.xy)-uInner)/(uOuter-uInner);
  float a = atan(vPos.y,vPos.x) + uTime*0.25;
  float bands = 0.55 + 0.45*h(floor(r*70.0));
  float clump = 0.82 + 0.18*sin(a*3.0 + r*12.0);
  float gap = 1.0 - (step(0.62,r) - step(0.68,r))*0.92;
  vec3 col = mix(vec3(0.66,0.52,0.36), vec3(0.97,0.90,0.72), h(floor(r*28.0)));
  float alpha = bands*gap*smoothstep(0.0,0.08,r)*(1.0-smoothstep(0.9,1.0,r));
  gl_FragColor = vec4(col*clump, alpha*0.92);
}`;
