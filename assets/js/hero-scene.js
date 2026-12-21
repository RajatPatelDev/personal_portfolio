// Cinematic hero world: a lightweight procedural 3D island, glass dome and orbital system.
const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function addTree(THREE, parent, x, y, z, scale = 1) {
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.035*scale,.06*scale,.55*scale,7),new THREE.MeshStandardMaterial({color:0x80634a,roughness:.9}));
  trunk.position.set(x,y+.26*scale,z); parent.add(trunk);
  [[0,.58,0,.27],[.12,.76,.02,.21],[-.12,.88,-.02,.18]].forEach(([dx,dy,dz,r])=>{
    const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(r*scale,1),new THREE.MeshStandardMaterial({color:0x597b55,roughness:.88,flatShading:true}));
    crown.position.set(x+dx*scale,y+dy*scale,z+dz*scale); crown.scale.set(1,1.2,1); parent.add(crown);
  });
}

function addHouse(THREE,parent,x,y,z) {
  const wall=new THREE.Mesh(new THREE.BoxGeometry(.72,.38,.48),new THREE.MeshStandardMaterial({color:0x243638,roughness:.38,metalness:.25}));
  wall.position.set(x,y+.22,z); parent.add(wall);
  const roof=new THREE.Mesh(new THREE.ConeGeometry(.52,.34,4),new THREE.MeshStandardMaterial({color:0x253b3d,metalness:.45,roughness:.3}));
  roof.rotation.y=Math.PI/4; roof.position.set(x,y+.58,z); parent.add(roof);
  const window=new THREE.Mesh(new THREE.PlaneGeometry(.18,.16),new THREE.MeshBasicMaterial({color:0x8be8d8}));
  window.position.set(x,y+.25,z+.246); parent.add(window);
}

/** Create the hero's floating ecosystem. Three.js is optional; CSS remains the fallback. */
export async function initHeroScene() {
  const canvas=document.querySelector("#hero-canvas");
  if(!canvas || reduceMotion) { canvas?.classList.add("is-fallback"); return; }
  let renderer,frame=0,visible=true,pointerX=0,pointerY=0,targetX=0,targetY=0;
  try {
    const THREE=await import(THREE_URL);
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(38,1,.1,100);
    camera.position.set(0,0,8.6);
    renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"low-power"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
    renderer.setClearColor(0x000000,0);

    const ecosystem=new THREE.Group();
    ecosystem.position.set(.65,-.15,0);
    scene.add(ecosystem);

    // Floating landmass: faceted stone underside with a broad, green upper surface.
    const rock=new THREE.Mesh(new THREE.IcosahedronGeometry(1.72,2),new THREE.MeshStandardMaterial({color:0x263c3b,roughness:.88,flatShading:true}));
    rock.scale.set(1.28,.43,.82); rock.position.y=-.45; ecosystem.add(rock);
    const land=new THREE.Mesh(new THREE.CylinderGeometry(1.42,1.55,.18,12,1),new THREE.MeshStandardMaterial({color:0x385b49,roughness:.95,flatShading:true}));
    land.scale.set(1.12,1,.76); land.position.y=-.12; ecosystem.add(land);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(1.5,.025,6,64),new THREE.MeshBasicMaterial({color:0x69e8d6,transparent:true,opacity:.72}));
    rim.rotation.x=Math.PI/2; rim.scale.set(1.12,.78,1); rim.position.y=-.02; ecosystem.add(rim);

    // Waterfall: translucent cyan ribbon falling from the island edge.
    const waterfall=new THREE.Mesh(new THREE.PlaneGeometry(.58,1.22,1,1),new THREE.MeshBasicMaterial({color:0x5dded8,transparent:true,opacity:.42,side:THREE.DoubleSide}));
    waterfall.position.set(.82,-1.08,.25); waterfall.rotation.z=-.12; ecosystem.add(waterfall);
    const fallGlow=new THREE.Mesh(new THREE.PlaneGeometry(.16,1.34),new THREE.MeshBasicMaterial({color:0xa3fff1,transparent:true,opacity:.22,side:THREE.DoubleSide}));
    fallGlow.position.set(.84,-1.08,.28); ecosystem.add(fallGlow);

    // Tiny architecture and vegetation give the island a recognizable inhabited scale.
    addHouse(THREE,ecosystem,-.15,-.08,.12);
    addTree(THREE,ecosystem,.78,-.08,-.18,1.1);
    addTree(THREE,ecosystem,-.92,-.08,-.16,.72);
    [[-.65,-.02,.42],[.35,-.02,.5],[1.02,-.02,.28]].forEach(([x,y,z])=>{
      const shrub=new THREE.Mesh(new THREE.IcosahedronGeometry(.16,1),new THREE.MeshStandardMaterial({color:0x68865d,flatShading:true}));
      shrub.position.set(x,y,z); shrub.scale.y=.7; ecosystem.add(shrub);
    });

    // Glass shell and orbital paths: transparent dome plus luminous elliptical rings.
    const dome=new THREE.Mesh(new THREE.SphereGeometry(2.02,48,32,0,Math.PI*2,0,Math.PI*.53),new THREE.MeshPhysicalMaterial({color:0x8ee9e0,metalness:.16,roughness:.08,transmission:.72,transparent:true,opacity:.17,side:THREE.DoubleSide,clearcoat:1,clearcoatRoughness:.08}));
    dome.scale.set(1.05,.88,.82); dome.position.y=-.08; ecosystem.add(dome);
    const orbitGroup=new THREE.Group(); ecosystem.add(orbitGroup);
    [2.18,2.38].forEach((radius,i)=>{
      const ring=new THREE.Mesh(new THREE.TorusGeometry(radius,.008,6,180),new THREE.MeshBasicMaterial({color:i?0xcbb68b:0x70eadb,transparent:true,opacity:i?.4:.58}));
      ring.rotation.set(i?1.12:.68,i?-.35:.4,i*.7); ring.scale.set(1.12,.72,1); orbitGroup.add(ring);
    });

    // Floating particles and lighting create depth without image textures or external assets.
    const count=180,positions=new Float32Array(count*3);
    for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*9;positions[i*3+1]=(Math.random()-.5)*5;positions[i*3+2]=(Math.random()-.5)*3;}
    const dustGeometry=new THREE.BufferGeometry();dustGeometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
    const dust=new THREE.Points(dustGeometry,new THREE.PointsMaterial({color:0xd8d5bb,size:.018,transparent:true,opacity:.65}));
    scene.add(dust);
    scene.add(new THREE.AmbientLight(0xdcebe4,1.45));
    const warm=new THREE.PointLight(0xe6c98e,34,13);warm.position.set(2.7,2.5,4);scene.add(warm);
    const cyan=new THREE.PointLight(0x50e8dc,28,12);cyan.position.set(-2,-1,3);scene.add(cyan);
    const top=new THREE.DirectionalLight(0xffffff,1.4);top.position.set(-1,4,5);scene.add(top);

    const resize=()=>{
      const {width,height}=canvas.getBoundingClientRect();if(!width||!height)return;
      renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();
      ecosystem.scale.setScalar(width<650?.64:width<1000?.82:1);
      ecosystem.position.x=width<760?0:.65;
    };
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);resize();
    const onPointer=(event)=>{targetX=(event.clientX/window.innerWidth-.5)*.55;targetY=(event.clientY/window.innerHeight-.5)*.35;};
    const reset=()=>{targetX=0;targetY=0;};
    window.addEventListener("pointermove",onPointer,{passive:true});
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)start();else stop();},{threshold:.04});
    observer.observe(canvas);
    let last=0;
    const render=(time)=>{
      frame=0;if(!visible||document.hidden)return;
      if(time-last<32){frame=requestAnimationFrame(render);return;}last=time;
      pointerX+=(targetX-pointerX)*.035;pointerY+=(targetY-pointerY)*.035;
      ecosystem.rotation.y+=.0012+pointerX*.002;ecosystem.rotation.x+=(pointerY*.08-ecosystem.rotation.x)*.015;
      orbitGroup.rotation.y-=.0011;orbitGroup.rotation.z+=.00035;dust.rotation.y-=.00012;
      camera.position.x+=(pointerX*.28-camera.position.x)*.02;camera.position.y+=(-pointerY*.2-camera.position.y)*.02;camera.lookAt(0,0,0);
      renderer.render(scene,camera);frame=requestAnimationFrame(render);
    };
    function start(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(render);}
    function stop(){if(frame)cancelAnimationFrame(frame);frame=0;}
    const onVisibility=()=>document.hidden?stop():start();
    document.addEventListener("visibilitychange",onVisibility);start();
    window.addEventListener("pagehide",()=>{
      stop();observer.disconnect();resizeObserver.disconnect();document.removeEventListener("visibilitychange",onVisibility);window.removeEventListener("pointermove",onPointer);
      scene.traverse(node=>{node.geometry?.dispose();if(Array.isArray(node.material))node.material.forEach(m=>m.dispose());else node.material?.dispose();});
      renderer?.dispose();
    },{once:true});
  } catch(error) {
    console.warn("3D portfolio environment unavailable; CSS fallback remains active.",error);
    canvas.classList.add("is-fallback");
  }
}
