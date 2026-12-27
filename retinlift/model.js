async function buildJar(canvas){
 const g=canvas.getContext("webgl",{alpha:true,antialias:false,premultipliedAlpha:false,preserveDrawingBuffer:true})
 if(!g)throw Error('WebGL')
 const prog=g.createProgram()
 function shader(kind,source){
 const s=g.createShader(kind);g.shaderSource(s,source);g.compileShader(s)
 if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s))
 g.attachShader(prog,s)}
 shader(g.VERTEX_SHADER,'attribute vec2 pos;varying vec2 uv;void main(){uv=pos;gl_Position=vec4(pos,0.,1.);}')
 shader(g.FRAGMENT_SHADER,`precision highp float;
 varying vec2 uv;uniform sampler2D jar,cream;
 uniform float angle,opening;
 vec3 photo(float x,float y){return texture2D(jar,vec2((x-470.)/850.,(y-292.)/760.)).rgb;}
 float gleam(float v){return exp(-v*v);}
 void main(){
 float s=.185+.38*opening,c=sqrt(1.-s*s),lift=1.51*opening;
 float x=uv.x*1.012,y=-uv.y*2.024-.5*lift;
 if(abs(x)>=1.)discard;
 float z=sqrt(1.-x*x);
 float yl=y+.72*c+lift;
 vec3 color;
 float a=1.-smoothstep(.994,1.,abs(x));
 if(yl>=-s*z&&yl<.419*c+s*z){
 if(yl<=s*z)color=photo(896.+x*394.,366.+yl/s*65.);
 else{
 float h=(yl-s*z)/c/.419;
 color=photo(896.+x*(396.+9.*smoothstep(.68,.77,h)),369.+z*68.+h*(159.+z*16.));
 color*=1.+.065*sin(128.*asin(x)+lift*90.)*smoothstep(.0,.07,h)*(1.-smoothstep(.32,.44,h));
 }
 color+=.2*gleam((x+.52-angle)*6.)+.08*gleam((x-.58+angle)*7.);
 }else{
 float zn=sqrt(max(.0,.801-x*x)),yn=y+.51*c;
 if(opening>0.&&abs(x)<.895&&yn>=-s*zn&&yn<s*zn+.27*c){
 if(yn<=s*zn){
 vec2 tc=vec2((411.+x*397.)/1459.,(221.+yn/s*232.)/936.);
 color=texture2D(cream,tc).rgb*(.76+.27*opening);
 }else{
 float h=(yn-s*zn)/c;
 color=vec3(.94,.94,.96)*(.92+.063*sin(85.*h+asin(x)*2.)+.07*gleam((x+.52)*10.));
 }
 }else{
 float h=(y-s*z)/c;
 if(h<-.31&&y>-.31*c-s*z&&opening>0.)color=vec3(.79,.81,.84)*(.92+.08*z);
 else{
 if(h<-.31||h>.77)discard;
 float b=asin(x)+angle,xx=sin(b),zz=cos(b),f=(h+.31)/1.08;
 color=photo(896.+xx*409.,538.+f*392.+zz*(77.+f*30.));
 if(f<.12||f>.88)color=photo(896.+x*400.,538.+f*392.+z*(77.+f*30.));
 else color=mix(color,vec3(.64,.78,.91),smoothstep(1.25,1.53,abs(b)));
 color*=.84+.17*z;
 color+=.095*gleam((x+.76-angle*.36)*8.)+.05*gleam((x-.79)*12.);
 }
 }}
 gl_FragColor=vec4(color,a);
 }`)
 g.linkProgram(prog);if(!g.getProgramParameter(prog,g.LINK_STATUS))throw Error(g.getProgramInfoLog(prog));g.useProgram(prog)
 const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW)
 const pos=g.getAttribLocation(prog,'pos');g.enableVertexAttribArray(pos);g.vertexAttribPointer(pos,2,g.FLOAT,false,0,0)
 await Promise.all(['pot','creme'].map(async(f,i)=>{
 let im=new Image;im.src=f+'.webp';await im.decode()
 g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture())
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im)
 for(let opt of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,opt,g.CLAMP_TO_EDGE)
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.uniform1i(g.getUniformLocation(prog,i?'cream':'jar'),i)
 }))
 const rot=g.getUniformLocation(prog,'angle'),lift=g.getUniformLocation(prog,'opening')
 return (r,s)=>{g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(rot,r);g.uniform1f(lift,s);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
}
