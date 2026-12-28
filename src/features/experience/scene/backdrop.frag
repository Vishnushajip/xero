uniform vec2 resolution;
uniform float time;
uniform float scroll;
uniform float title;
uniform float lift;
uniform float works;
uniform float services;
uniform vec3 tone;
uniform sampler2D lettering;
uniform vec2 pointer;

// Screen coordinates map onto a cylindrical bank of LED panels.
float hairline(vec2 uv, float thickness) {
  vec2 lines = abs(fract(uv + .5) - .5) / max(fwidth(uv),vec2(.00001));
  return 1.0-smoothstep(.0,thickness,min(lines.x, lines.y));
}
float square(vec2 p,vec2 halfSize){
  vec2 edge=abs(p)-halfSize;
  return 1.-smoothstep(-.002,.002,max(edge.x,edge.y));
}
float logo(vec2 uv) {
  if(max(abs(uv.x),abs(uv.y))>.505)return 0.;
  return texture2D(lettering, vec2(uv.x+.5, .75+uv.y*.5)).r;
}
void main() {
  vec2 uv=gl_FragCoord.xy/resolution-.5;
  float ar=resolution.x/resolution.y;
  vec2 p=uv*vec2(ar,1.);
  float t=time*.42;
  vec2 q=p+pointer*.017;
  float r=.94;
  vec2 wall=vec2(atan(q.x,r)*r, q.y*r/sqrt(r*r+q.x*q.x));
  wall.x+=.095*scroll;
  wall*=1./mix(.57,1.,smoothstep(.45,1.5,ar));
  vec2 panel=wall*vec2(2.3,2.65);
  vec2 cell=fract(panel);
  float gap=smoothstep(.005,.015,min(min(cell.x,cell.y),min(1.-cell.x,1.-cell.y)));
  float grid=hairline(wall*38.,1.1);
  float sub=hairline(wall*220.,.68);
  vec2 marker=abs(fract(wall*4.45+.5)-.5);
  float crosshair=max(square(marker,vec2(.022,.0018)),square(marker,vec2(.0018,.022)));
  float vignette=1.-smoothstep(.25,.95,length(uv*vec2(1.4,1.)));
  float angle=length(wall+vec2(.36*cos(t*.86),.38*sin(t*.74)));
  float stripes=smoothstep(-.04,.04,cos(40.*angle+t+3.*sin(t*.56+wall.x*6.)));
  float colorMode=smoothstep(-.45,.28,sin(t*1.4+.65));
  float lights=pow(.5+.5*sin(5.*wall.x+1.6*sin(4.*wall.y+t)+t),2.);
  vec3 glow=mix(vec3(.012,.065,.095),vec3(.025,.39,.5),lights);
  glow=mix(glow,vec3(.01,.28,.145),.5+.5*sin(t*.94-1.8));
  vec3 pattern=mix(vec3(stripes*.41),glow,colorMode);
  pattern*=.4+.6*lights;
  vec3 panels=pattern*mix(.58,.36,works);
  panels=mix(panels,tone*(.04+.1*lights),services);
  panels*=gap*(.63+.37*sub);
  vec3 col=(panels+vec3(.003,.005,.008)+vec3(.082,.089,.095)*grid+crosshair*.26)*vignette;
  if(works>.001) {
    vec2 repeatUV=fract(wall*vec2(2.6,7.)+vec2(time*.025,.5));
    float words=texture2D(lettering,vec2(repeatUV.x, .01+repeatUV.y*.47)).r;
    col+=words*works*(1.-smoothstep(2.8,3.7,scroll))*.105*vignette;
  }
  if(title>.001){
    vec2 glyphPos=(p-vec2(0.,lift+mix(.03,.053,smoothstep(.5,1.3,ar))))/vec2(1.063,.234);
    glyphPos/=min(1.,ar*.63);
    float letters=logo(glyphPos);
    col+=title*(vec3(1.08)*letters+.075*max(0.,1.-length(glyphPos*vec2(1.25,1.08))));
  }
  gl_FragColor=vec4(col,1.);
}
