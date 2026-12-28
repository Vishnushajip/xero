uniform vec2 resolution;
uniform float time;
uniform float scroll;
uniform float title;
uniform float zoom;
uniform float lift;
uniform float works;
uniform float services;
uniform float marquee;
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
  return texture2D(lettering, vec2(uv.x+.5, (2.5+uv.y)/3.)).r;
}
void main() {
  vec2 uv=gl_FragCoord.xy/resolution-.5;
  float ar=resolution.x/resolution.y;
  vec2 p=uv*vec2(ar,1.);
  float t=time*.72;
  vec2 q=p/zoom+pointer*.017;
  float r=.94;
  vec2 wall=vec2(atan(q.x,r)*r, q.y*r/sqrt(r*r+q.x*q.x));
  wall.x+=.095*scroll+.27*smoothstep(19.,23.5,scroll);
  wall*=1./mix(.57,1.,smoothstep(.45,1.5,ar));
  vec2 panel=wall*vec2(2.3,2.65);
  vec2 cell=fract(panel);
  float gap=smoothstep(.005,.015,min(min(cell.x,cell.y),min(1.-cell.x,1.-cell.y)));
  float grid=hairline(wall*38.,1.1);
  float sub=hairline(wall*220.,.68);
  vec2 marker=abs(fract(wall*4.45+.5)-.5);
  float crosshair=max(square(marker,vec2(.022,.0018)),square(marker,vec2(.0018,.022)));
  float vignette=1.-smoothstep(.25,.95,length(uv*vec2(1.4,1.)));
  // The LED program alternates rolling black-and-white bands with
  // independent pools of coloured light moving across the room.
  float cycle=mod(time,12.);
  float angle=length(wall+vec2(.43*cos(t*.86),.38*sin(t*.74)));
  float wave=mix(39.*angle+3.*sin(t*.56+wall.x*6.),32.*(wall.x-wall.y)+3.*sin(wall.x*5.+t),step(6.,cycle));
  float stripes=smoothstep(-.05,.05,cos(wave+3.1*t));
  float bands=smoothstep(.1,.42,cos((cycle-5.6)*1.57))*smoothstep(2.6,3.4,time);
  float lights=pow(.5+.5*sin(6.*wall.x+1.7*sin(5.*wall.y+t)+t*1.4),2.);
  vec3 aqua=vec3(.016,.35,.43);
  vec3 violet=vec3(.095,.12,.64);
  vec3 tint=mix(aqua,violet,smoothstep(.08,.78,sin(t*1.5+3.3)));
  tint=mix(tint,vec3(.008,.29,.105),smoothstep(.3,.92,cos(t*.7+.45)));
  vec3 pattern=mix(tint*(.08+lights),vec3(stripes*.53)*(.5+.5*lights),bands);
  vec3 panels=pattern*mix(.48,.28,works)*(1.-smoothstep(1.05,2.27,zoom));
  float gallery=smoothstep(3.,3.74,scroll)*(1.-smoothstep(9.28,9.99,scroll));
  panels=mix(panels,panels*.23+tone*(.03+.07*lights),gallery);
  panels=mix(panels,tone*(.04+.1*lights),services);
  panels*=gap*(.63+.37*sub);
  vec3 col=(panels+vec3(.003,.005,.008)+vec3(.082,.089,.095)*grid+crosshair*.26)*vignette;
  if(works>.001) {
    vec2 repeatUV=fract(wall*vec2(2.6,7.)+vec2(time*.025,.5));
    float words=texture2D(lettering,vec2(repeatUV.x,(1.01+repeatUV.y*.97)/3.)).r;
    col+=words*works*(1.-smoothstep(2.8,3.7,scroll))*.105*vignette;
  }
  if(marquee>.001) {
    vec2 ticker=wall*vec2(.55,2.45)+vec2(.46*scroll+time*.06,.5);
    vec2 local=fract(ticker);
    float letters=texture2D(lettering,vec2(local.x,(local.y*.96+.02)/3.)).r;
    col+=marquee*gap*vignette*letters*mix(.21,.37,sub);
  }
  if(title>.001){
    vec2 glyphPos=(p-vec2(0.,lift+mix(.03,.053,smoothstep(.5,1.3,ar))))/vec2(1.063,.234)/zoom;
    glyphPos/=min(1.,ar*.63);
    float letters=logo(glyphPos);
    col+=title*(vec3(1.08)*letters+.075*max(0.,1.-length(glyphPos*vec2(1.25,1.08))));
  }
  gl_FragColor=vec4(col,1.);
}
