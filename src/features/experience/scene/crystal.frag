uniform vec2 resolution;
uniform sampler2D room;
uniform float time;
uniform float title;
uniform float zoom;
uniform float works;
uniform vec3 tone;
varying vec3 face;
varying vec3 point;

float rand(vec2 pos) {
  vec3 p=fract(vec3(pos.xyx)*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
vec3 sampleRoom(vec2 p){
  return texture2D(room,1.-abs(mod(p,2.)-1.)).rgb;
}
// The faces look through the same rendered room. A slightly different
// refraction vector per channel creates the thin coloured edges.
void main(){
  vec2 uv=gl_FragCoord.xy/resolution;
  vec2 p=point.xy;
  vec2 ratio=vec2(resolution.y/resolution.x,1.);
  vec3 n=normalize(face);
  float bevel=1.-smoothstep(.04,.12,abs(abs(point.z)-.20));
  float edge=pow(1.-abs(n.z),2.);
  float noise=rand(gl_FragCoord.xy+floor(time*10.));
  vec2 grain=vec2(noise-.5,rand(gl_FragCoord.yx)-.5);
  vec2 ripple=vec2(sin(p.y*71.+sin(p.x*42.)+time),cos(p.x*53.+p.y*2.+time*.7));
  ripple+=.5*sin(p.yx*193.+p*19.);
  vec2 warp=ratio*(grain*.011+ripple*.003)*mix(.56,1.,smoothstep(.46,1.4,resolution.x/resolution.y));
  vec2 refraction=n.xy*ratio;
  float normalScale=length(n.xy);
  vec2 tc=uv+warp-refraction*.22+(uv-.5)*.045;
  vec2 prism=ratio*(n.xy*.034+grain*.002+ripple*.0015);
  vec3 light=vec3(sampleRoom(tc+prism).r,sampleRoom(tc).g,sampleRoom(tc-prism).b);
  vec2 mirrorUV=vec2(.5)-vec2(1.,-.97)*(uv-.5)+.32*refraction+warp;
  vec3 reflectLight=sampleRoom(mirrorUV);
  vec3 other=sampleRoom(tc+vec2(.002,-.004));
  vec3 glass=light*1.65+other*.34+reflectLight*(.31+.68*edge);
  vec2 etched=abs(fract(15.*(p+ripple*.004+grain*.009))-.5);
  float lines=smoothstep(.39,.49,max(etched.x,etched.y));
  glass+=vec3(.006,.008,.012)+noise*.03+(.035+.07*edge)*tone+lines*.06;
  float shine=pow(.5+.5*cos(dot(point,vec3(4.2,-4.8,.3))+time*.74+n.x*7.),5.);
  float spectral=sin(point.x*17.+point.y*6.+time*.6+11.*n.x);
  vec3 hue=.5+.5*cos(6.283*(vec3(0.,.33,.67)+spectral*.49));
  glass+=shine*(hue*.27*normalScale+vec3(.02,.03,.04));
  glass=mix(glass,glass*.18+tone*.14*(1.+shine),works*.62);
  glass+=edge*vec3(.036,.052,.078);
  glass*=mix(1.,.33,smoothstep(1.08,2.15,zoom));
  if(abs(face.z)<.99 && bevel>.7){
    glass+=pow(.5+.5*sin(dot(p,vec2(4.,3.))+time*.42+face.x*2.),4.)*(hue*.32+.26);
  }
  // Scatter high-contrast lettering at the surface of the front facet.
  vec3 white=sampleRoom(uv+warp*.84);
  float sparkle=smoothstep(.68,.98,white.r)*title;
  glass=mix(glass,vec3(1.12),sparkle);
  gl_FragColor=vec4(glass,1.);
}
