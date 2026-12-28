uniform sampler2D sceneMap;
uniform vec2 resolution;
uniform float bend;
uniform float time;

// A spherical caustic travels out from the optical axis. The two sides
// sample the live scene in opposite directions across the bright rim.
void main(){
  vec2 uv=gl_FragCoord.xy/resolution;
  vec2 aspect=vec2(resolution.x/resolution.y,1.);
  vec2 q=(uv-.5)*aspect;
  float r=max(length(q),.0001);
  vec2 dir=q/r;
  float aperture=min(aspect.x,1.);
  float rim=.31*aperture;
  float edge=r-rim;
  float warp=exp(-r*r*1.75)*bend;
  float ripple=sin(edge*218.+time*3.)*exp(-abs(edge)*18.);
  float travel=edge+ripple*.007*warp;
  float sampleRadius=mix(r,travel*1.8,warp);
  float twist=warp*warp*(.35+sin(11.*r-time*1.3)*.36);
  vec2 rotated=mat2(cos(twist),sin(twist),-sin(twist),cos(twist))*dir;
  vec2 st=.5+rotated*sampleRadius/aspect;
  st.y+=.073*warp;
  st=1.-abs(mod(st,2.)-1.);
  vec2 spread=dir*.005*warp/aspect;
  vec3 color=vec3(texture2D(sceneMap,st+spread).r,
                  texture2D(sceneMap,st).g,
                  texture2D(sceneMap,st-spread).b);
  float rimLight=exp(-abs(edge)*24.)*warp;
  float core=smoothstep(.23,.56,warp)*(1.-smoothstep(.9,1.,bend));
  core*=1.-smoothstep(-.14,-.034,edge/aperture);
  color*=1.-.93*core;
  float glint=length((q/aperture-vec2(-.092,.058))*vec2(.57,1.8));
  color+=rimLight*vec3(.11,.13,.15)+core*exp(-glint*46.)*2.;
  gl_FragColor=vec4(color,1.);
}
