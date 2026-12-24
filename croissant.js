// Build two adjoining closed meshes in the coordinate system of the food
// photograph. The matching lower edges stay joined as the upper folds peel back.
function makeCroissant(canvas, invalidate) {
  const gl = canvas.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:false});
  if (!gl) return null;
  const upper = [[-470,18],[-451,-10],[-409,-51],[-345,-80],[-306,-126],[-252,-164],[-207,-178],[-158,-183],[-124,-213],[-68,-239],[-22,-253],[39,-254],[100,-244],[114,-226],[140,-205],[158,-198],[176,-182],[218,-171],[255,-148],[282,-115],[309,-110],[318,-101],[368,-87],[399,-68],[430,-54],[457,-20],[465,25]];
  const lower = [[-470,18],[-466,54],[-449,86],[-413,112],[-388,121],[-361,123],[-331,131],[-302,148],[-234,154],[-198,166],[-162,184],[-128,206],[-93,215],[-50,217],[-23,232],[0,239],[41,262],[77,271],[110,248],[165,217],[227,200],[296,142],[367,114],[404,90],[452,52],[465,25]];
  const {sin,cos,PI}=Math;
  function curve(points,x) {
    const i=points.findIndex(([u])=>u>=x);
    if (i<=0) return points[0][1];
    const [a,b]=points[i-1], [c,d]=points[i];
    const [u,v]=points[Math.max(0,i-2)], [s,t]=points[Math.min(i+1,points.length-1)];
    const p=(x-a)/(c-a);
    return b+(d-b)*p*p*(3-2*p)+(c-a)*p*(1-p)*((1-p)*(d-v)/(c-u)-p*(t-b)/(s-a));
  }
  function fracture(a) {
    return 15*sin(3*a)+10*cos(7*a)+5*sin(13*a)+3*sin(22*a)+1.6*sin(51*a)+cos(67*a);
  }

  // Pockets sit between the folds, in the local coordinates of each torn face.
  // Each row gives the centre, two radii and shear of a cavity.
  const pockets=[
    [-155, -20, 43, 69, .35],[-105, 72, 57, 36,-.62],
    [-70,-101, 60, 38,-.25],[-43, -9, 65, 59,-.38],
    [ 13,  97, 38, 54, .52],[ 41,-95, 55, 43, .17],
    [ 73,  12, 42, 75, .44],[135, 80, 50, 23,-.5],
    [155, -33, 55, 64,-.22],[-123,-97,24,27,.24]
  ];
  function crumbSurface(y,z,side,radius){
    // Warp the walls so neighbouring bubbles share thin, uneven edges.
    const u=side*y+10*sin(.044*z+.02*y)+4*cos(.094*y-.08*z);
    const v=z+12*sin(.039*y)+4*sin(.127*z+.1*y);
    let depth=0,lip=0;
    for(const [cy,cz,h,w,slope] of pockets){
      const dy=u-cy,dz=v-cz;
      const d=((dy+slope*dz)/h)**2+(dz/w)**2;
      if(d>1.55)continue;
      depth=Math.max(depth,Math.sqrt(Math.max(0,1-d))*Math.min(h,w)/60);
      lip=Math.max(lip,Math.max(0,1-2.6*Math.abs(d-1)));
    }
    const fade=Math.min(1,(1-radius)*8);
    const folds=4*sin(u*.069+v*.02)+2*cos(.19*v-.12*u)+sin(.39*u+v*.29);
    return [fade*(30*depth-5*lip+folds-12),depth*fade,lip*fade];
  }

  // The camera looks down the positive Z axis toward the table. Rings
  // describe the laminated crust and a second set closes each exposed end.
  function build(side) {
    const vertices=[], indices=[];
    const slices=96, steps=208, rings=78;
    for(let i=0;i<=slices+rings;i++){
      const cut=i>slices;
      const radius=cut ? 1-(i-slices-1)/(rings-1) : 1;
      const distance=Math.min(1,i/slices);
      const base=side*(side<0?470:465)*(1-distance);
      for(let j=0;j<=steps;j++){
        const a=j*2*PI/steps;
        const x=base+fracture(a)*Math.pow(distance,5)*radius;
        const top=curve(upper,x),bottom=curve(lower,x);
        const h=(bottom-top)/2;
        const y=(top+bottom)/2-h*cos(a)*radius;
        const ridge=sin(.058*x-.008*y+.4*sin(y*.022));
        const z=h*.79*sin(a)*radius*(1+.036*ridge);
        let u,v,px=x,gx=cos(a),gy=sin(a),gz=ridge;
        if(!cut) {
          // Orthographic projection of the crust, with a margin at the silhouette.
          u=690+.89*x*.989+.456*y*.977;
          v=608-.456*x*.989+.89*y*.977;
        }else{
          // Map the actual crumb photograph to the irregular inner surface.
          const q=-cos(a)*radius, r=sin(a)*radius;
          const grain=side<0 ? q : -.93*q+.22*r;
          u=535+211*grain+side*13;
          v=567+55*grain+(side<0 ? 69*r : 72*r+16*q);
          const [relief,depth,lip]=crumbSurface(y,z,side,radius);
          px+=side*relief;
          gx=depth;
          gy=lip;
          gz=q;
        }
        vertices.push(px,y,z,u/1254,v/1254,cut?radius:-1,gx,gy,gz);
        const index=i*(steps+1)+j;
        if (i && j && i!==slices+1) {
          const prev=index-steps-1;
          indices.push(prev-1,prev,index,index, index-1,prev-1);
        }
      }
    }
    // The crust already forms a continuous surface when closed. Drawing
    // the folded interior then can leave a hairline along the shared edge.
    const mesh=upload(vertices,indices);
    mesh.crustCount=slices*steps*6;
    return mesh;
  }

  // The folded crumb pulls into thin sheets. Each strip has two roots buried
  // in the cut faces and a shared tear line, with finer fibres breaking last.
  function buildLayers(){
    const vertices=[],indices=[];
    const steps=28;
    // height, depth, half-width, release point
    for(const [y,z,w,end] of [
      [-171,64,15,.42],[-128,91,23,.56],[-86,-62,38,.46],[-58,72,17,.66],
      [-24,-65,23,.68],[5,58,33,.80],[44,26,21,1]
    ]){
      for(let layer=0;layer<3;layer++){
        const width=w*[1,.36,.12][layer];
        const height=y+layer*w*.42;
        const depth=z+layer*12;
        for(let i=0;i<=steps;i++){
          const t=i/steps;
          for(const edge of [-1,1]){
            const index=vertices.length/9;
            const ripple=sin(y*3+t*12+edge)+.45*cos(t*27+y);
            vertices.push(t,height,depth,
              (646+.5*height)/1254,(745+.32*height+edge*width*.65)/1254,2,
              end+layer*.044,edge*width*(1+ripple*.16),ripple);
            if(i && edge===1)indices.push(index-3,index-2,index,index,index-1,index-3);
          }
        }
      }
    }
    return upload(vertices,indices);
  }
  function upload(vertices,indices){
    const buffers = {count:indices.length, points:gl.createBuffer(), faces:gl.createBuffer()};
    gl.bindBuffer(gl.ARRAY_BUFFER,buffers.points);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buffers.faces);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
    return buffers;
  }

  const vs=`
    attribute vec3 point;
    attribute vec3 mapping;
    attribute vec3 curve;
    uniform vec2 resolution;
    uniform vec2 center;
    uniform vec3 pose;
    uniform float unit;
    uniform float side;
    uniform float split;
    varying vec3 surface;
    varying vec3 grain;
    vec2 rotate(vec2 p,float a){
      float c=cos(a),s=sin(a);
      return vec2(c*p.x-s*p.y,s*p.x+c*p.y);
    }
    vec3 openHalf(vec3 pos,float dir){
      // The tear travels down from the crown. Both meshes share a stationary
      // hinge in the lower crumb, so the base never comes apart.
      float hinge=145.;
      float reach=1.-smoothstep(-160.,hinge,pos.y);
      float pull=split*mix(reach,1.,split);
      // The tips move as solid pieces. Only the crumb near the seam stretches.
      float wing=smoothstep(40.,310.,abs(pos.x));
      float bend=mix(pull*(1.-smoothstep(30.,hinge,pos.y)),.62*split,wing);
      float turn=mix(.30*reach*pull,.18*split,wing);
      pos.xz=rotate(pos.xz,-dir*turn);
      pos.xy=rotate(pos.xy-vec2(0.,hinge),dir*.23*bend)+vec2(0.,hinge);
      return pos;
    }
    void main(){
      surface=mapping;
      grain=curve;
      vec3 pos;
      if(mapping.z>1.){
        float release=smoothstep(curve.x,curve.x+.13,split);
        float t=point.x;
        vec3 anchor=vec3(32.,13.*sin(point.y*.12),15.*cos(point.y*.07));
        vec3 root=openHalf(vec3(0.,point.yz)+side*anchor,side);
        vec3 other=openHalf(vec3(0.,point.yz)-side*anchor,-side);
        float join=.5+side*.105*sin(point.y*.27);
        // Curl the loose fibres back inside the folds as the halves settle.
        float curl=smoothstep(.25,1.,release);
        float lengthAfter=38.+28.*sin(point.y*.21+side*2.)+curve.z*3.;
        vec3 tip=root+vec3(-side*lengthAfter,14.*sin(point.y*.23),-10.);
        pos=mix(root,mix(mix(root,other,join),tip,release),t);
        float thin=smoothstep(0.,curve.x+.1,split);
        float fold=sin(t*1.57);
        float taper=1.-smoothstep(.68,1.,point.x)*smoothstep(0.,.16,release);
        pos.y+=curve.y*(1.-fold*(.24+.56*thin))*taper;
        pos.y+=fold*(5.+10.*sin(point.y*.13)+release*6.)+curve.z*1.2;
        pos.z+=fold*9.;
        pos=mix(pos,root,curl);
        surface.xy+=vec2(1.,.6)*side*(1.-point.x)*.028;
        grain=vec3(curve.y,fold,release);
      }else{
        pos=openHalf(point,side);
      }
      pos.xz=rotate(pos.xz,-pose.y);
      pos.yz=rotate(pos.yz,pose.z);
      pos.xy=rotate(pos.xy,pose.x);
      float perspective=1.-pos.z/4400.;
      vec2 screen=pos.xy*unit+(center-.5*resolution)*perspective;
      gl_Position=vec4(screen*vec2(2.,-2.)/resolution,-pos.z/1750.,perspective);
    }`;
  const fs=`
    precision highp float;
    varying vec3 surface;
    varying vec3 grain;
    uniform sampler2D crust;
    uniform sampler2D crumb;
    uniform vec3 pose;
    uniform float split;
    uniform float side;
    void main(){
      vec3 c;
      if(surface.z<0.){
        c=texture2D(crust,surface.xy).rgb;
        float shade=.92+.08*grain.y+.08*grain.x+.018*grain.z;
        shade+=.10*pose.y*side-.1*split;
        c*=shade;
        c+=vec3(.09,.06,.024)*pow(max(0.,grain.x*.55+grain.y*.835),20.)*max(0.,grain.z);
      }else if(surface.z>1.){
        c=texture2D(crumb,surface.xy).rgb;
        c=mix(c,vec3(1.,.91,.78),.15);
        c*=.91+.08*grain.y-.12*grain.x/32.-.16*grain.z;
      }else{
        c=texture2D(crumb,surface.xy).rgb;
        float edge=smoothstep(.87,1.,surface.z);
        // A second crop of the soft crumb breaks up the stretched texture
        // along the steep walls of the pockets.
        vec2 fibreUV=vec2(.515,.595)+vec2(.45*surface.x-.192,
          .28*surface.x-.12+(surface.y-.452)*.35);
        vec3 fibres=texture2D(crumb,fibreUV).rgb;
        float hollow=smoothstep(.04,.87,grain.x);
        c=mix(c,vec3(1.,.93,.81),.23+.17*grain.y);
        c*=vec3(1.)+.48*(fibres-vec3(.90,.80,.64));
        c*=mix(vec3(1.05,1.06,1.05),vec3(.66,.44,.28),hollow);
        c*=mix(vec3(1.),vec3(.66,.49,.33),edge);
        float light=smoothstep(.09,.72,split)*(1.-smoothstep(-.65,.42,grain.z));
        c*=.79+.21*smoothstep(0.,.45,split)-.07*grain.z;
        c+=vec3(.13,.078,.028)*light*(1.-hollow*.65);
      }
      gl_FragColor=vec4(c,1.);
    }`;
  const program=gl.createProgram();
  for(const [type,source] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
      console.warn(gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
  gl.useProgram(program);
  const attrs=["point","mapping","curve"].map(name=>gl.getAttribLocation(program,name));
  const loc={};
  for(const name of ["resolution","center","unit","side","split","pose","crust","crumb"]){
    loc[name]=gl.getUniformLocation(program,name);
  }
  const pieces=[build(-1),build(1)];
  const layers=buildLayers();
  gl.enable(gl.DEPTH_TEST);
  let ready=0,arrival=0,lost=false;
  function fallback(){
    lost=true;
    canvas.parentElement.classList.remove("rendered");
    canvas.dispatchEvent(new Event("pastryfallback"));
  }
  ["croissant","croissant-detail"].forEach((name,i)=>{
    const image=new Image();
    image.onload=()=>{
      gl.activeTexture(gl.TEXTURE0+i);
      gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,image)}
      catch {fallback();return}
      gl.uniform1i(i===0?loc.crust:loc.crumb,i);
      ready++;
      if(ready===2)arrival=performance.now();
      invalidate();
    };
    image.onerror=fallback;
    image.src="assets/"+name+".webp";
  });
  canvas.addEventListener("webglcontextlost",fallback);
  return ({width,height,cx,cy,size,roll,yaw,pitch,split,still})=>{
    if(ready!==2||lost)return;
    const entry=still ? 0 : Math.max(0,1-(performance.now()-arrival)/1500)**3;
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(loc.resolution,width,height);
    gl.uniform2f(loc.center,cx,cy);
    gl.uniform1f(loc.unit,size/935*(1-entry*.18));
    gl.uniform1f(loc.split,split);
    gl.uniform3f(loc.pose,roll+entry*.35,yaw-entry*.68,pitch+entry*.12);
    function drawMesh(piece,side){
      gl.uniform1f(loc.side,side);
      gl.bindBuffer(gl.ARRAY_BUFFER,piece.points);
      attrs.forEach((attr,i)=>{
        gl.enableVertexAttribArray(attr);
        gl.vertexAttribPointer(attr,3,gl.FLOAT,false,36,i*12);
      });
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,piece.faces);
      gl.drawElements(gl.TRIANGLES,split>0?piece.count:piece.crustCount,gl.UNSIGNED_SHORT,0);
    }
    drawMesh(pieces[0],-1);
    drawMesh(pieces[1],1);
    if(split>0){
      drawMesh(layers,-1);
      drawMesh(layers,1);
    }
    canvas.parentElement.classList.add("rendered");
    if(entry>.0001)invalidate();
  };
}
