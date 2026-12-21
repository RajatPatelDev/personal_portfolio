// Cinematic hero world: detailed low-poly island, glass canopy and restrained orbital lighting.
const THREE_URL="https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function material(THREE,color,roughness=.8,metalness=0){return new THREE.MeshStandardMaterial({color,roughness,metalness,flatShading:true});}
function addTree(THREE,parent,x,y,z,scale=1){
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.025*scale,.045*scale,.48*scale,7),material(THREE,0x70523b,.95));
  trunk.position.set(x,y+.23*scale,z);parent.add(trunk);
  const leafMaterial=material(THREE,0x4f8055,.94);
  const clusters=[[0,.48,0,.19],[.12,.64,.015,.16],[-.11,.72,-.025,.145],[.025,.84,.01,.12]];
  clusters.forEach(([dx,dy,dz,r],index)=>{
    const leaf=new THREE.Mesh(new THREE.IcosahedronGeometry(r*scale,index===0?1:0),leafMaterial);
    leaf.position.set(x+dx*scale,y+dy*scale,z+dz*scale);
    leaf.scale.set(1.05,1.22,.95);parent.add(leaf);
  });
  // Small branch silhouettes make the canopy read as a tree rather than a green sphere.
  const branch=new THREE.Mesh(new THREE.CylinderGeometry(.012*scale,.02*scale,.24*scale,5),material(THREE,0x70523b));
  branch.position.set(x+.08*scale,y+.48*scale,z);branch.rotation.z=-.65;parent.add(branch);
}
function addHouse(THREE,parent,x,y,z){
  const house=new THREE.Group();house.position.set(x,y,z);parent.add(house);
  const walls=new THREE.Mesh(new THREE.BoxGeometry(.76,.4,.58),material(THREE,0x526a60,.42,.2));walls.position.y=.22;house.add(walls);
  const roof=new THREE.Mesh(new THREE.ConeGeometry(.59,.34,4),material(THREE,0x485d5b,.38,.35));roof.rotation.y=Math.PI/4;roof.position.y=.59;house.add(roof);
  const glass=new THREE.Mesh(new THREE.BoxGeometry(.3,.2,.018),new THREE.MeshStandardMaterial({color:0x9af8e9,emissive:0x348e80,emissiveIntensity:.9,roughness:.22,metalness:.25}));
  glass.position.set(0,.25,.3);house.add(glass);
  const door=new THREE.Mesh(new THREE.BoxGeometry(.12,.25,.02),material(THREE,0x182726,.55));door.position.set(.23,.13,.3);house.add(door);
}

function addExplorer(THREE,parent,x,y,z){
  const figure=new THREE.Group();figure.position.set(x,y,z);parent.add(figure);
  const coat=material(THREE,0x172b32,.72,.08),skin=material(THREE,0xc89b72,.82),dark=material(THREE,0x101a1d,.8);
  const body=new THREE.Mesh(new THREE.CapsuleGeometry(.075,.2,4,7),coat);body.position.set(0,.2,0);figure.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.065,10,8),skin);head.position.set(0,.38,.015);figure.add(head);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(.067,10,7,0,Math.PI*2,0,Math.PI*.55),dark);hair.position.set(0,.405,.008);figure.add(hair);
  const legs=new THREE.Mesh(new THREE.BoxGeometry(.17,.12,.12),dark);legs.position.set(.02,.055,.015);figure.add(legs);
  const backpack=new THREE.Mesh(new THREE.BoxGeometry(.11,.16,.07),material(THREE,0x9b8058,.8));backpack.position.set(-.085,.23,-.015);figure.add(backpack);
  return figure;
}
function addCat(THREE,parent,x,y,z){
  const cat=new THREE.Group();cat.position.set(x,y,z);parent.add(cat);
  const fur=material(THREE,0xd9d5c8,.92),dark=material(THREE,0x343b3a,.9),eye=new THREE.MeshBasicMaterial({color:0xd8c38e});
  const body=new THREE.Mesh(new THREE.SphereGeometry(.13,12,9),fur);body.scale.set(1.25,.72,.78);body.position.y=.12;cat.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.095,12,9),fur);head.position.set(.12,.22,.015);cat.add(head);
  [-.055,.055].forEach(dx=>{const ear=new THREE.Mesh(new THREE.ConeGeometry(.035,.09,5),fur);ear.position.set(.085+dx,.31,.01);cat.add(ear);});
  const tail=new THREE.Mesh(new THREE.TorusGeometry(.09,.018,5,16,Math.PI*1.4),dark);tail.position.set(-.15,.2,-.01);tail.rotation.z=1.2;cat.add(tail);
  const eyes=new THREE.Mesh(new THREE.SphereGeometry(.012,6,6),eye);eyes.position.set(.2,.235,.09);cat.add(eyes);
  return cat;
}

function addRock(THREE,parent,x,y,z,sx,sy,sz,color=0x273b39){
  const mesh=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),material(THREE,color,.96));
  mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);parent.add(mesh);return mesh;
}

export async function initHeroScene(){
  const canvas=document.querySelector("#hero-canvas");
  if(!canvas||reduceMotion){canvas?.classList.add("is-fallback");return;}
  let renderer,frame=0,visible=true,pointerX=0,pointerY=0,targetX=0,targetY=0;
  try{
    const THREE=await import(THREE_URL);
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(0,.18,8.2);
    renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35));
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.28;
    renderer.setClearColor(0x000000,0);

    const world=new THREE.Group();world.position.set(.5,-.02,0);scene.add(world);
    // Faceted floating rock base, layered soil shelf and a grassy island surface.
    addRock(THREE,world,0,-.48,0,1.68,.47,1.02,0x243b38);
    addRock(THREE,world,-.82,-.66,.04,.52,.3,.64,0x314c43);
    addRock(THREE,world,.86,-.67,-.02,.58,.27,.59,0x1d3433);
    const soil=new THREE.Mesh(new THREE.CylinderGeometry(1.45,1.58,.22,14,1),material(THREE,0x344f3f,.98));
    soil.scale.set(1.12,1,.76);soil.position.y=-.17;world.add(soil);
    const grass=new THREE.Mesh(new THREE.CircleGeometry(1.48,48),new THREE.MeshStandardMaterial({color:0x426448,roughness:1,side:THREE.DoubleSide}));
    grass.rotation.x=-Math.PI/2;grass.scale.set(1.1,.77,1);grass.position.y=-.045;world.add(grass);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(1.48,.018,5,96),new THREE.MeshBasicMaterial({color:0x63d9ca,transparent:true,opacity:.5}));
    rim.rotation.x=Math.PI/2;rim.scale.set(1.1,.78,1);rim.position.y=-.02;world.add(rim);

    // Waterfall sheets with subtle layered highlights and a dark rock lip.
    const fallGroup=new THREE.Group();fallGroup.position.set(.88,-.82,.42);fallGroup.rotation.z=-.08;world.add(fallGroup);
    const waterMat=new THREE.MeshPhysicalMaterial({color:0x43bdb5,roughness:.16,metalness:.12,transparent:true,opacity:.62,side:THREE.DoubleSide});
    const water=new THREE.Mesh(new THREE.PlaneGeometry(.42,1.35,8,18),waterMat);water.position.y=-.16;fallGroup.add(water);
    const waterLine=new THREE.Mesh(new THREE.PlaneGeometry(.045,1.3),new THREE.MeshBasicMaterial({color:0xa4fff0,transparent:true,opacity:.42,side:THREE.DoubleSide}));
    waterLine.position.set(-.1,-.16,.012);fallGroup.add(waterLine);
    addRock(THREE,world,.9,-.92,.4,.36,.2,.32,0x1e3431);

    // Main cabin, distinct tree silhouettes and low shrubs across the island.
    addHouse(THREE,world,-.12,-.02,.18);
    addExplorer(THREE,world,-.58,-.02,.28);
    addCat(THREE,world,.28,-.02,.52);
    addTree(THREE,world,.78,-.02,-.18,1.05);
    addTree(THREE,world,-.94,-.02,-.14,.76);
    [[-.64,.0,.42,.12],[.36,.0,.52,.1],[1.12,.0,.22,.13],[-1.2,.0,.1,.1]].forEach(([x,y,z,r])=>{
      const shrub=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),material(THREE,0x456b4d,.96));shrub.position.set(x,y,z);shrub.scale.y=.72;world.add(shrub);
    });
    // Tiny warm path lights make the island feel inhabited.
    [[-.62,.02,.2],[.52,.02,.32]].forEach(([x,y,z])=>{
      const lamp=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),new THREE.MeshBasicMaterial({color:0xe8c98d}));
      lamp.position.set(x,y,z);world.add(lamp);
    });

    // Clear glass half-dome: deliberately low opacity so the miniature remains readable.
    const dome=new THREE.Mesh(new THREE.SphereGeometry(2.02,48,32,0,Math.PI*2,0,Math.PI*.52),
      new THREE.MeshPhysicalMaterial({color:0xb6e9df,metalness:.05,roughness:.16,transmission:.22,transparent:true,opacity:.055,side:THREE.DoubleSide,clearcoat:1,clearcoatRoughness:.1,depthWrite:false}));
    dome.scale.set(1.08,.88,.86);dome.position.y=-.06;world.add(dome);
    const edge=new THREE.Mesh(new THREE.TorusGeometry(2.02,.012,5,128),new THREE.MeshBasicMaterial({color:0x9beee0,transparent:true,opacity:.42}));
    edge.scale.set(1.08,.86,1);edge.position.y=-.06;world.add(edge);

    const orbits=new THREE.Group();world.add(orbits);
    [2.28,2.52].forEach((radius,index)=>{
      const ring=new THREE.Mesh(new THREE.TorusGeometry(radius,.006,5,180),new THREE.MeshBasicMaterial({color:index?0xcbb68b:0x70eadb,transparent:true,opacity:index?.3:.4}));
      ring.rotation.set(index?1.12:.68,index?-.35:.4,index*.7);ring.scale.set(1.1,.72,1);orbits.add(ring);
    });

    // Fine dust only; avoid oversized particles that can muddy the centerpiece.
    const count=110,positions=new Float32Array(count*3);
    for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*9;positions[i*3+1]=(Math.random()-.5)*5;positions[i*3+2]=(Math.random()-.5)*3;}
    const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute("position",new THREE.BufferAttribute(positions,3));
    const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xd8d5bb,size:.009,transparent:true,opacity:.48}));scene.add(dust);

    scene.add(new THREE.AmbientLight(0xdcebe1,1.35));
    const warm=new THREE.DirectionalLight(0xffdba6,3.4);warm.position.set(3,4,5);scene.add(warm);
    const cyan=new THREE.PointLight(0x50d9cc,10,12);cyan.position.set(-2,-1,3);scene.add(cyan);
    const fill=new THREE.DirectionalLight(0xb4e9dc,1.65);fill.position.set(-4,1,-3);scene.add(fill);

    // Prefer the authored GLB island. Keep the procedural world visible if the model
    // cannot be fetched (offline, CDN failure, or a local preview without the build step).
    try{
      const {GLTFLoader}=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js/+esm");
      const loader=new GLTFLoader();
      const modelUrl=new URL("../models/hero/floating-island.glb",import.meta.url);
      const gltf=await loader.loadAsync(modelUrl.href);
      const island=gltf.scene;
      island.name="Portfolio hero island GLB";
      island.position.set(0,.02,0);
      island.scale.setScalar(1);
      island.traverse(node=>{
        if(node.isMesh){
          node.castShadow=false;
          node.receiveShadow=false;
          if(node.material){
            node.material.needsUpdate=true;
            if(node.material.transparent)node.material.depthWrite=false;
          }
        }
      });
      // Retain the independently animated orbital rings and remove only procedural
      // island geometry after the GLB is fully loaded and ready to display.
      for(const child of [...world.children]){
        if(child===orbits)continue;
        world.remove(child);
        child.traverse?.(node=>{
          node.geometry?.dispose();
          if(Array.isArray(node.material))node.material.forEach(item=>item.dispose());
          else node.material?.dispose();
        });
      }
      world.add(island);
      canvas.classList.add("has-glb-model");
    }catch(modelError){
      console.warn("Hero GLB unavailable; using procedural island fallback.",modelError);
      canvas.classList.add("uses-procedural-fallback");
    }

    const resize=()=>{
      const {width,height}=canvas.getBoundingClientRect();if(!width||!height)return;
      renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();
      const scale=width<650?.62:width<1000?.78:.92;world.scale.setScalar(scale);
      world.position.x=width<760?0:.48;
    };
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);resize();
    const onPointer=event=>{targetX=(event.clientX/window.innerWidth-.5)*.32;targetY=(event.clientY/window.innerHeight-.5)*.2;};
    window.addEventListener("pointermove",onPointer,{passive:true});
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)start();else stop();},{threshold:.04});
    observer.observe(canvas);let last=0;
    const render=time=>{
      frame=0;if(!visible||document.hidden)return;
      if(time-last<32){frame=requestAnimationFrame(render);return;}last=time;
      pointerX+=(targetX-pointerX)*.025;pointerY+=(targetY-pointerY)*.025;
      world.rotation.y+=.00065+pointerX*.001;world.rotation.x+=(pointerY*.04-world.rotation.x)*.012;
      orbits.rotation.y-=.0007;orbits.rotation.z+=.0002;dust.rotation.y-=.00008;
      camera.position.x+=(pointerX*.18-camera.position.x)*.015;camera.position.y+=(.12-pointerY*.14-camera.position.y)*.015;camera.lookAt(0,-.05,0);
      renderer.render(scene,camera);frame=requestAnimationFrame(render);
    };
    function start(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(render);}
    function stop(){if(frame)cancelAnimationFrame(frame);frame=0;}
    const visibility=()=>document.hidden?stop():start();
    document.addEventListener("visibilitychange",visibility);start();
    window.addEventListener("pagehide",()=>{
      stop();observer.disconnect();resizeObserver.disconnect();document.removeEventListener("visibilitychange",visibility);window.removeEventListener("pointermove",onPointer);
      scene.traverse(node=>{node.geometry?.dispose();if(Array.isArray(node.material))node.material.forEach(m=>m.dispose());else node.material?.dispose();});renderer?.dispose();
    },{once:true});
  }catch(error){console.warn("3D portfolio scene unavailable; CSS fallback remains active.",error);canvas.classList.add("is-fallback");}
}
