(function(){
  function showFallback(){
    document.getElementById('fallback').style.display = 'flex';
    document.getElementById('gate').style.display = 'none';
  }
  function hasWebGL(){
    try{
      var c = document.createElement('canvas');
      var gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if(!(window.WebGLRenderingContext && gl)) return false;
      var lose = gl.getExtension('WEBGL_lose_context');   // release the probe context
      if(lose) lose.loseContext();
      return true;
    }catch(e){ return false; }
  }
  if(!hasWebGL()){ showFallback(); return; }

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var isMobile = window.matchMedia('(pointer: coarse)').matches || Math.min(window.innerWidth, window.innerHeight) < 600;
    function getPR(){ return Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2); }

    /* ====== แก้ข้อมูลติดต่อตรงนี้ ======
       ช่องที่เว้นว่างไว้ ('') จะไม่ถูกแสดงในหน้าเว็บ */
    var CONTACT = {
      email: 'jakree2550.beam@gmail.com',
      phone: '094 9684966',
      instagram: 'https://www.instagram.com/b.eem._/',
      github: '',                                  // เช่น 'https://github.com/beam' (เว้นว่าง = ไม่แสดง)
      freelance: 'Fiverr / Upwork / Freelancer.com'
    };
    function esc(v){
      return String(v).replace(/[&<>"']/g, function(ch){
        return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch];
      });
    }
    function fullUrl(u){ return u ? (/^https?:\/\//.test(u) ? u : 'https://' + u) : ''; }
    function shortUrl(u){ return u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''); }
    function buildContactHtml(){
      var c = CONTACT, h = '';
      var gh = fullUrl(c.github), ig = fullUrl(c.instagram);
      var tel = c.phone ? String(c.phone).replace(/[^\d+]/g, '') : '';
      if(c.email)     h += '<div class="contact-line"><span class="k">email</span> → ' + esc(c.email) + '</div>';
      if(c.phone)     h += '<div class="contact-line"><span class="k">phone</span> → ' + esc(c.phone) + '</div>';
      if(ig)          h += '<div class="contact-line"><span class="k">instagram</span> → ' + esc(shortUrl(ig)) + '</div>';
      if(gh)          h += '<div class="contact-line"><span class="k">github</span> → ' + esc(shortUrl(gh)) + '</div>';
      if(c.freelance) h += '<div class="contact-line"><span class="k">freelance</span> → ' + esc(c.freelance) + '</div>';
      if(c.email) h += '<a class="btn" href="mailto:' + esc(c.email) + '">ส่งอีเมล</a>';
      if(tel)     h += '<a class="btn" href="tel:' + esc(tel) + '">โทร</a>';
      if(ig)      h += '<a class="btn" href="' + esc(ig) + '" target="_blank" rel="noopener noreferrer">Instagram</a>';
      if(gh)      h += '<a class="btn" href="' + esc(gh) + '" target="_blank" rel="noopener noreferrer">GitHub</a>';
      if(!c.email && !tel && !ig && !gh) h += '<p>กำลังอัปเดตช่องทางติดต่อ กรุณากลับมาใหม่เร็ว ๆ นี้</p>';
      return h;
    }

    function skillGroup(title, items, cls){
      return '<div class="skill-group"><div class="skill-title">' + title + '</div><div class="stack lg ' + cls + '">' +
        items.map(function(i){ return '<span>' + i + '</span>'; }).join('') + '</div></div>';
    }

    var CONTENT = {
      about: {
        tag: '01 · about.md',
        title: 'เกี่ยวกับผม',
        html:
          '<p>นักศึกษา<strong>วิศวกรรมเครื่องกล</strong> วัย 19 ปี จากประเทศไทย เรียนเนื้อหาด้าน<strong>กลศาสตร์วิศวกรรม</strong> ควบคู่กับการฝึกเขียนโปรแกรมด้วยตัวเองในสาย Python และ C</p>' +
          '<p>สไตล์การเขียนโค้ดเน้น<strong>ความเรียบง่าย กระชับ และเป็นฟังก์ชัน</strong> — เชื่อว่าโค้ดที่ดีที่สุดคือโค้ดที่คนอื่นอ่านแล้วเข้าใจทันที</p>' +
          '<p>เวลาเจอปัญหาเทคนิคยาก ๆ มักตั้งคำถามกับสมมติฐานตั้งต้นก่อนเสมอ และหาเหตุผลรองรับทุกขั้นตอนอย่างละเอียดก่อนลงมือแก้จริง</p>'
      },
      projects: {
        tag: '02 · projects/',
        title: 'ผลงาน',
        html:
          '<div class="card"><div class="title">Voice-Controlled AI Assistant</div>' +
          '<p style="margin-bottom:0">ผู้ช่วยสั่งงานด้วยเสียงบน Windows ใช้โมเดลภาษารันในเครื่อง (Ollama, gemma3:1b) ร่วมกับ Google Speech-to-Text และ edge-tts เสียงไทยแบบ Neural ผ่านการดีบักซ้ำหลายรอบจนใช้งานลื่นไหล</p>' +
          '<div class="stack"><span>Python</span><span>Ollama · gemma3:1b</span><span>Google STT</span><span>edge-tts (Thai)</span></div></div>' +
          '<div class="card"><div class="title">Interactive Letter Page</div>' +
          '<p style="margin-bottom:0">หน้าเว็บจดหมายแสดงความยินดีแบบอินเทอร์แอกทีฟ แตะเพื่อเปิดซอง มีแกลเลอรีรูปที่เลื่อนต่อเนื่อง ข้อความที่กางอ่านได้ เพลงประกอบ และตัวนับจำนวนวัน รองรับการใช้งานบนมือถือ เผยแพร่บน GitHub Pages</p>' +
          '<div class="stack"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>GitHub Pages</span></div>' +
          '<a class="btn" href="https://beambeem1.github.io/Congratulations4/" target="_blank" rel="noopener noreferrer">เปิดดูผลงาน ↗</a></div>' +
          '<div class="card"><div class="title">Engineering Mechanics Problem Sets</div>' +
          '<p style="margin-bottom:0">แก้โจทย์สมดุลแรงในระบบ 3 มิติ (3D statics equilibrium) โดยตรวจสอบสมมติฐานและที่มาของแต่ละขั้นตอนอย่างเข้มงวดก่อนสรุปคำตอบ</p>' +
          '<div class="stack"><span>Statics</span><span>3D equilibrium</span><span>Applied math</span></div></div>'
      },
      skills: {
        tag: '03 · skills.json',
        title: 'ทักษะ',
        html:
          '<p>เครื่องมือและทักษะที่ใช้จริงในโปรเจกต์ของผม พร้อมสิ่งที่กำลังเรียนเพิ่ม</p>' +
          skillGroup('Languages', ['Python', 'C', 'JavaScript', 'HTML / CSS'], 'accent') +
          skillGroup('Focus', ['Simple &amp; functional code', 'Automation', 'AI tooling'], 'teal') +
          skillGroup('Tools &amp; APIs', ['Ollama (gemma3:1b)', 'Google Speech-to-Text', 'edge-tts (Thai)', 'Three.js', 'GitHub Pages'], '') +
          skillGroup('Engineering', ['Statics', '3D equilibrium', 'Applied math'], '') +
          skillGroup('Currently learning', ['generators', 'decorators'], 'dashed') +
          '<div class="status"><span class="dot"></span>Open to freelance work</div>'
      },
      contact: {
        tag: '04 · contact.sh',
        title: 'ติดต่อ / จ้างงาน',
        html: buildContactHtml()
      }
    };

    var panelEl = document.getElementById('panel');
    var panelClose = document.getElementById('panelClose');
    var lastFocus = null;
    function renderPanel(key){
      var c = CONTENT[key];
      if(!c) return;
      document.getElementById('panelBody').innerHTML =
        '<div class="tag">' + c.tag + '</div><h3>' + c.title + '</h3>' + c.html;
      if(!panelEl.classList.contains('open')) lastFocus = document.activeElement;
      panelEl.classList.add('open');
      panelEl.setAttribute('aria-hidden', 'false');
      panelEl.scrollTop = 0;
      panelClose.focus({ preventScroll:true });
    }
    function closePanel(keepNav){
      if(!panelEl.classList.contains('open')) return;
      panelEl.classList.remove('open');
      panelEl.setAttribute('aria-hidden', 'true');
      if(!keepNav) setActiveNav(null);
      if(lastFocus && document.contains(lastFocus) && lastFocus.focus) lastFocus.focus({ preventScroll:true });
    }
    panelClose.addEventListener('click', function(){ closePanel(); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closePanel(); });

    var wrap = document.getElementById('canvas-wrap');
    var scene = new THREE.Scene();
    var col = { bg:0x10131a, wall:0x141826, floor:0x0d0f16, desk:0x232838,
                frame:0x1b1f2a, accent:0xe8b74b, accent2:0x6fd6c4, dim:0x3a4256 };
    scene.background = new THREE.Color(col.bg);
    scene.fog = new THREE.FogExp2(col.bg, 0.03);

    var camera = new THREE.PerspectiveCamera(45, window.innerWidth/window.innerHeight, 0.1, 150);
    var renderer;
    try{
      renderer = new THREE.WebGLRenderer({ antialias:!isMobile, alpha:false, powerPreference:'high-performance' });
    }catch(err){ showFallback(); return; }
    renderer.setPixelRatio(getPR());
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    wrap.appendChild(renderer.domElement);
    var canvas = renderer.domElement;
    canvas.addEventListener('webglcontextlost', function(e){ e.preventDefault(); }, false);
    var maxAniso = renderer.capabilities.getMaxAnisotropy();

    /* ---------- helpers ---------- */
    function rnd(a, b){ return a + Math.random() * (b - a); }
    function makeCanvasTexture(draw, w, h){
      var cnv = document.createElement('canvas');
      cnv.width = w; cnv.height = h;
      var ctx = cnv.getContext('2d');
      draw(ctx, w, h);
      var tex = new THREE.CanvasTexture(cnv);
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
      return tex;
    }
    function mat(color, rough, metal){
      return new THREE.MeshStandardMaterial({ color:color, roughness: rough === undefined ? 0.8 : rough, metalness: metal || 0 });
    }
    function nocast(m){ m.userData.noCast = true; return m; }
    function put(obj, x, y, z, parent){ obj.position.set(x, y, z); (parent || scene).add(obj); return obj; }
    function box(w, h, d, m, x, y, z, parent){
      return put(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z, parent);
    }
    function bar(a, b, r, m, parent){
      var A = new THREE.Vector3(a[0], a[1], a[2]);
      var B = new THREE.Vector3(b[0], b[1], b[2]);
      var dir = B.clone().sub(A);
      var len = dir.length();
      var mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 8), m);
      mesh.position.copy(A).addScaledVector(dir, 0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      (parent || scene).add(mesh);
      return mesh;
    }

    var interactive = [];
    function registerInteractive(obj, type){
      obj.userData.type = type;
      obj.traverse(function(child){ child.userData.type = type; });
      interactive.push(obj);
    }

    /* ---------- lights ---------- */
    scene.add(new THREE.AmbientLight(0x30354a, 0.5));
    scene.add(new THREE.HemisphereLight(0x5a6aa0, 0x2a1d14, 0.4));
    var dirLight = new THREE.DirectionalLight(0xffffff, 0.3);
    dirLight.position.set(3, 6, 4);
    scene.add(dirLight);
    var screenGlow = new THREE.PointLight(col.accent2, 1.4, 6, 2);
    screenGlow.position.set(-1.0, 1.35, -0.9);
    scene.add(screenGlow);
    var deskGlow = new THREE.PointLight(col.accent, 0.7, 4, 2);
    deskGlow.position.set(0.9, 1.4, 0.0);
    scene.add(deskGlow);
    var skillsGlow = new THREE.PointLight(col.accent2, 1.0, 4, 2);
    skillsGlow.position.set(1.7, 2.1, -0.4);
    scene.add(skillsGlow);

    // moonlight streaming in through the window
    var moonSpot = new THREE.SpotLight(0x9bbcff, 1.4, 14, 0.6, 0.9, 1.4);
    moonSpot.position.set(3.2, 2.4, -3.4);
    moonSpot.target.position.set(1.4, 0, 0.6);
    moonSpot.castShadow = true;
    moonSpot.shadow.mapSize.set(1024, 1024);
    moonSpot.shadow.bias = -0.0006;
    moonSpot.shadow.camera.near = 0.5;
    moonSpot.shadow.camera.far = 14;
    scene.add(moonSpot);
    scene.add(moonSpot.target);

    /* ---------- ground, floor, rug ---------- */
    var ground = nocast(new THREE.Mesh(new THREE.PlaneGeometry(80, 80), mat(col.floor, 0.95, 0.05)));
    ground.rotation.x = -Math.PI/2;
    ground.position.y = -0.14;
    scene.add(ground);
    var grid = new THREE.GridHelper(60, 120, 0x2a3040, 0x1a1e2a);
    grid.position.y = -0.138;
    scene.add(grid);

    var floorTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#1a1512'; ctx.fillRect(0, 0, w, h);
      var rows = 40, rowH = h / rows;
      for(var r = 0; r < rows; r++){
        var y = r * rowH, x = -rnd(0, 200);
        while(x < w){
          var len = rnd(150, 340);
          ctx.fillStyle = 'hsl(24,' + (22 + Math.random()*8) + '%,' + (19 + Math.random()*8) + '%)';
          ctx.fillRect(x + 1, y + 1, len - 2, rowH - 2);
          for(var g = 0; g < 5; g++){
            ctx.strokeStyle = 'rgba(0,0,0,' + rnd(0.05, 0.14) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            var gy = y + rnd(3, rowH - 3);
            ctx.moveTo(x + 2, gy); ctx.lineTo(x + len - 2, gy + rnd(-2, 2));
            ctx.stroke();
          }
          x += len;
        }
      }
    }, 1024, 1024);
    var slabSide = mat(0x0f1118, 0.9);
    var slabTop = new THREE.MeshStandardMaterial({ map:floorTex, roughness:0.55, metalness:0.05 });
    nocast(box(11.4, 0.14, 9.5, [slabSide, slabSide, slabTop, slabSide, slabSide, slabSide], 0.7, -0.07, 1.15));

    var rugTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#1d2a33'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(111,214,196,0.22)'; ctx.lineWidth = 2;
      for(var yy = 64; yy < h - 64; yy += 64){
        for(var xx = 64; xx < w - 64; xx += 64){
          ctx.beginPath();
          ctx.moveTo(xx, yy - 24); ctx.lineTo(xx + 24, yy); ctx.lineTo(xx, yy + 24); ctx.lineTo(xx - 24, yy); ctx.closePath();
          ctx.stroke();
        }
      }
      ctx.strokeStyle = '#e8b74b'; ctx.lineWidth = 7; ctx.strokeRect(14, 14, w - 28, h - 28);
      ctx.strokeStyle = '#6fd6c4'; ctx.lineWidth = 2; ctx.strokeRect(32, 32, w - 64, h - 64);
    }, 512, 512);
    var rugSide = mat(0x1d2a33, 1);
    var rugTop = new THREE.MeshStandardMaterial({ map:rugTex, roughness:1 });
    nocast(box(4.4, 0.02, 3.0, [rugSide, rugSide, rugTop, rugSide, rugSide, rugSide], 0, 0.01, -0.2));

    /* ---------- walls & trim ---------- */
    function makeWallTex(units){
      return makeCanvasTexture(function(ctx, w, h){
        var g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#1c2134'); g.addColorStop(1, '#141827');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        for(var i = 0; i < 2500; i++){
          ctx.fillStyle = 'rgba(255,255,255,' + rnd(0.005, 0.025) + ')';
          ctx.fillRect(rnd(0, w), rnd(0, h), 1.5, 1.5);
        }
        var wain = h * (1.1 / 3.4);
        ctx.fillStyle = '#1e2436'; ctx.fillRect(0, h - wain, w, wain);
        ctx.fillStyle = '#2c344a'; ctx.fillRect(0, h - wain - 4, w, 8);
        var n = Math.round(units), pw = w / n;
        ctx.strokeStyle = '#2a3248'; ctx.lineWidth = 3;
        for(var p = 0; p < n; p++) ctx.strokeRect(p * pw + 14, h - wain + 20, pw - 28, wain - 40);
      }, 1024, 512);
    }
    var wallEdge = mat(0x0f121b, 1);
    function wallMats(units, innerIdx){
      var arr = [wallEdge, wallEdge, wallEdge, wallEdge, wallEdge, wallEdge];
      arr[innerIdx] = new THREE.MeshStandardMaterial({ map:makeWallTex(units), roughness:1 });
      return arr;
    }
    nocast(box(11.8, 3.4, 0.2, wallMats(11, 4), 0.7, 1.7, -3.7));   // back wall (unmoved — window, clock, door, shelf all stay put)
    nocast(box(0.2, 3.4, 9.9, wallMats(9, 0), -5.1, 1.7, 1.15));    // left wall (unmoved — bookshelf, whiteboard, AC stay put)
    var rightWall = nocast(box(0.2, 3.4, 9.9, wallMats(9, 1), 6.5, 1.7, 1.15));    // right wall — pushed out for more floor space
    var frontWall = nocast(box(11.8, 3.4, 0.2, wallMats(11, 5), 0.7, 1.7, 6.0));   // front wall — pushed out for more floor space
    var backWall = nocast(box(11.8, 3.4, 0.2, wallMats(11, 4), 0.7, 1.7, -3.7));
    var leftWall = nocast(box(0.2, 3.4, 9.9, wallMats(9, 0), -5.1, 1.7, 1.15));
    var trimMat = mat(0x2c344a, 0.6);
    box(11.4, 0.16, 0.05, trimMat, 0.7, 0.08, -3.575);
    box(0.05, 0.16, 9.7, trimMat, -4.975, 0.08, 1.15);
    box(0.05, 0.16, 9.7, trimMat, 6.375, 0.08, 1.15);
    box(11.4, 0.16, 0.05, trimMat, 0.7, 0.08, 5.875);
    box(11.4, 0.08, 0.08, trimMat, 0.7, 3.36, -3.56);
    box(0.08, 0.08, 9.7, trimMat, -4.96, 3.36, 1.15);
    box(0.08, 0.08, 9.7, trimMat, 6.36, 3.36, 1.15);
    box(11.4, 0.08, 0.08, trimMat, 0.7, 3.36, 5.86);
    var ledTeal = new THREE.MeshStandardMaterial({ color:0x000000, emissive:col.accent2, emissiveIntensity:1.3 });
    var ledAmber = new THREE.MeshStandardMaterial({ color:0x000000, emissive:col.accent, emissiveIntensity:1.3 });
    nocast(box(11.0, 0.025, 0.025, ledTeal, 0.7, 3.27, -3.57));
    nocast(box(0.025, 0.025, 9.3, ledAmber, -4.97, 3.27, 1.15));
    nocast(box(0.025, 0.025, 9.3, ledAmber, 6.37, 3.27, 1.15));
    nocast(box(11.0, 0.025, 0.025, ledTeal, 0.7, 3.27, 5.87));

    /* ---------- ceiling ---------- */
    // A real ceiling would block the elevated orbit camera used throughout this
    // scene, so it's rendered with BackSide: solid and lit from inside (visible
    // looking up from within the room) but invisible to the camera looking down
    // at the room from above, which is how every view in this scene works.
    var ceilingTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#12151f'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#232941'; ctx.lineWidth = 2;
      for(var cx = 0; cx < w; cx += 64){ ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke(); }
      for(var cy = 0; cy < h; cy += 64){ ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke(); }
    }, 512, 512);
    var ceiling = nocast(new THREE.Mesh(new THREE.PlaneGeometry(11.6, 9.7), new THREE.MeshStandardMaterial({ map:ceilingTex, roughness:1, side:THREE.FrontSide })));
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0.7, 3.39, 1.15);
    scene.add(ceiling);
    // small flush ceiling light, recentred over the newly opened floor area
    var ceilingFixture = new THREE.PointLight(0xfff2d8, 0.5, 7, 2);
    ceilingFixture.position.set(3.4, 3.2, 3.0);
    scene.add(ceilingFixture);
    nocast(box(0.3, 0.02, 0.3, new THREE.MeshStandardMaterial({ color:0x000000, emissive:0xfff2d8, emissiveIntensity:0.8 }), 3.4, 3.375, 3.0));

    /* ---------- window (night city) ---------- */
    var nightTex = makeCanvasTexture(function(ctx, w, h){
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#0a1030'); g.addColorStop(0.6, '#1d2952'); g.addColorStop(1, '#3b3560');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for(var i = 0; i < 90; i++){
        ctx.fillStyle = 'rgba(255,255,255,' + rnd(0.3, 0.9) + ')';
        ctx.fillRect(rnd(0, w), rnd(0, h * 0.7), rnd(1, 2.2), rnd(1, 2.2));
      }
      var mg = ctx.createRadialGradient(w*0.75, h*0.25, 4, w*0.75, h*0.25, 70);
      mg.addColorStop(0, 'rgba(255,248,220,0.9)'); mg.addColorStop(1, 'rgba(255,248,220,0)');
      ctx.fillStyle = mg; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f3efe0'; ctx.beginPath(); ctx.arc(w*0.75, h*0.25, 26, 0, Math.PI*2); ctx.fill();
      for(var bx = 0; bx < w; ){
        var bw = rnd(24, 54), bh = rnd(70, 220);
        ctx.fillStyle = '#0c1024'; ctx.fillRect(bx, h - bh, bw, bh);
        for(var wy = h - bh + 8; wy < h - 6; wy += 14){
          for(var wx = bx + 5; wx < bx + bw - 6; wx += 10){
            if(Math.random() < 0.3){
              ctx.fillStyle = Math.random() < 0.7 ? 'rgba(232,183,75,0.85)' : 'rgba(111,214,196,0.8)';
              ctx.fillRect(wx, wy, 4, 6);
            }
          }
        }
        bx += bw + rnd(0, 6);
      }
    }, 512, 512);
    var winX = 3.2, winY = 2.15;
    var glass = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.3), new THREE.MeshBasicMaterial({ map:nightTex, fog:false }));
    nocast(glass); put(glass, winX, winY, -3.595);
    var winFrameMat = mat(0x2c344a, 0.5);
    box(0.09, 1.5, 0.06, winFrameMat, winX - 0.8, winY, -3.57);
    box(0.09, 1.5, 0.06, winFrameMat, winX + 0.8, winY, -3.57);
    box(1.7, 0.09, 0.06, winFrameMat, winX, winY + 0.705, -3.57);
    box(1.7, 0.09, 0.06, winFrameMat, winX, winY - 0.705, -3.57);
    box(0.04, 1.3, 0.04, winFrameMat, winX, winY, -3.57);
    box(1.5, 0.04, 0.04, winFrameMat, winX, winY, -3.57);
    box(1.9, 0.05, 0.2, winFrameMat, winX, winY - 0.76, -3.5);
    var rodMat = mat(col.accent, 0.4, 0.2);
    bar([winX - 1.25, 3.05, -3.5], [winX + 1.25, 3.05, -3.5], 0.014, rodMat);
    var curtainMat = mat(0x2a3350, 0.95);
    [-1, 1].forEach(function(side){
      for(var c = 0; c < 4; c++){
        box(0.075, 2.0, 0.06 + rnd(0, 0.05), curtainMat, winX + side * (1.02 + c * 0.075), 2.03, -3.5);
      }
    });

    /* ---------- wall clock (real time) ---------- */
    var clockGroup = new THREE.Group();
    clockGroup.position.set(0.7, 2.75, -3.575);
    scene.add(clockGroup);
    var clockFaceTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#10131a'; ctx.beginPath(); ctx.arc(w/2, h/2, w/2, 0, Math.PI*2); ctx.fill();
      for(var i = 0; i < 12; i++){
        var a = i / 12 * Math.PI * 2, major = i % 3 === 0;
        ctx.strokeStyle = major ? '#e8b74b' : '#8b93a7';
        ctx.lineWidth = major ? 7 : 4;
        ctx.beginPath();
        ctx.moveTo(w/2 + Math.sin(a) * w * (major ? 0.36 : 0.40), h/2 - Math.cos(a) * h * (major ? 0.36 : 0.40));
        ctx.lineTo(w/2 + Math.sin(a) * w * 0.46, h/2 - Math.cos(a) * h * 0.46);
        ctx.stroke();
      }
    }, 256, 256);
    var clockFace = nocast(new THREE.Mesh(new THREE.CircleGeometry(0.26, 48), new THREE.MeshStandardMaterial({ map:clockFaceTex, roughness:0.6 })));
    clockGroup.add(clockFace);
    var clockRim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.02, 10, 48), mat(col.accent, 0.4, 0.2));
    clockGroup.add(clockRim);
    function makeHand(w, len, z, color){
      var g = new THREE.BoxGeometry(w, len, 0.006); g.translate(0, len / 2, 0);
      var m = nocast(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color:color, emissive:color, emissiveIntensity:0.25, roughness:0.5 })));
      m.position.z = z; clockGroup.add(m); return m;
    }
    var hourHand = makeHand(0.022, 0.13, 0.008, 0xe7e9ee);
    var minHand  = makeHand(0.014, 0.20, 0.014, 0xe7e9ee);
    var secHand  = makeHand(0.006, 0.22, 0.02, col.accent);

    function updateClock(){
      var d = new Date();
      var s = d.getSeconds() + (reduceMotion ? 0 : d.getMilliseconds() / 1000);
      var m = d.getMinutes() + s / 60;
      var h = (d.getHours() % 12) + m / 60;
      hourHand.rotation.z = -h / 12 * Math.PI * 2;
      minHand.rotation.z = -m / 60 * Math.PI * 2;
      secHand.rotation.z = -s / 60 * Math.PI * 2;
    }
    updateClock();

    /* ---------- wall art ---------- */
    function makeArt(w, h, draw, x, y, z){
      var g = new THREE.Group();
      var tex = makeCanvasTexture(draw, 256, 256);
      box(w + 0.07, h + 0.07, 0.04, mat(0x1b1f2a, 0.5), 0, 0, 0, g);
      var art = nocast(new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map:tex, roughness:0.8 })));
      put(art, 0, 0, 0.022, g);
      g.position.set(x, y, z); scene.add(g);
      return g;
    }
    makeArt(0.55, 0.75, function(ctx, w, h){   // blueprint gear
      ctx.fillStyle = '#12324a'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(127,208,255,0.18)'; ctx.lineWidth = 1;
      for(var i = 0; i <= w; i += 16){ ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke(); }
      ctx.strokeStyle = '#7fd0ff'; ctx.lineWidth = 3;
      var cx = w/2, cy = h/2;
      ctx.beginPath();
      for(var k = 0; k < 12; k++){
        var a0 = k / 12 * Math.PI * 2, a1 = (k + 0.5) / 12 * Math.PI * 2;
        ctx.arc(cx, cy, 78, a0, a0 + 0.2);
        ctx.lineTo(cx + Math.cos(a0 + 0.2) * 96, cy + Math.sin(a0 + 0.2) * 96);
        ctx.arc(cx, cy, 96, a0 + 0.2, a1);
        ctx.lineTo(cx + Math.cos(a1) * 78, cy + Math.sin(a1) * 78);
      }
      ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 28, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 110, cy); ctx.lineTo(cx + 110, cy); ctx.moveTo(cx, cy - 110); ctx.lineTo(cx, cy + 110); ctx.setLineDash([6, 6]); ctx.stroke();
    }, -1.5, 2.6, -3.575);
    makeArt(0.8, 0.55, function(ctx, w, h){    // dusk mountains
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#2a2f5a'); g.addColorStop(0.6, '#c9784a'); g.addColorStop(1, '#e8b74b');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#e8b74b'; ctx.beginPath(); ctx.arc(w * 0.68, h * 0.55, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b2033'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h*0.7); ctx.lineTo(w*0.25, h*0.45); ctx.lineTo(w*0.45, h*0.68); ctx.lineTo(w*0.65, h*0.4); ctx.lineTo(w, h*0.72); ctx.lineTo(w, h); ctx.fill();
      ctx.fillStyle = '#10131a'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h*0.85); ctx.lineTo(w*0.35, h*0.62); ctx.lineTo(w*0.7, h*0.86); ctx.lineTo(w, h*0.75); ctx.lineTo(w, h); ctx.fill();
    }, -0.5, 2.7, -3.575);

    /* ---------- desk ---------- */
    var deskTex = makeCanvasTexture(function(ctx, w, h){
      var tones = ['#6b5540', '#745c45', '#654f3a', '#6e5842'];
      var rows = tones.length, rh = h / rows;
      for(var r = 0; r < rows; r++){
        var y0 = r * rh;
        var gr = ctx.createLinearGradient(0, y0, 0, y0 + rh);
        gr.addColorStop(0, tones[r]); gr.addColorStop(0.5, tones[(r + 1) % rows]); gr.addColorStop(1, tones[r]);
        ctx.fillStyle = gr; ctx.fillRect(0, y0, w, rh);
        for(var i = 0; i < 22; i++){
          ctx.strokeStyle = 'rgba(40,25,15,' + rnd(0.05, 0.16) + ')';
          ctx.lineWidth = rnd(0.8, 2);
          var y = y0 + rnd(3, rh - 3);
          ctx.beginPath(); ctx.moveTo(0, y);
          ctx.bezierCurveTo(w * 0.3, y + rnd(-4, 4), w * 0.6, y + rnd(-4, 4), w, y + rnd(-3, 3));
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(15,9,4,0.5)'; ctx.fillRect(0, y0, w, 2);                  // plank seam
        ctx.fillRect(rnd(0.2, 0.8) * w, y0, 2, rh);                                     // butt joint
        ctx.fillStyle = 'rgba(255,230,190,0.05)'; ctx.fillRect(0, y0 + 2, w, 1);        // edge highlight
      }
      for(var k = 0; k < 3; k++){
        var kx = rnd(0.1, 0.9) * w, ky = rnd(0.1, 0.9) * h;
        ctx.strokeStyle = 'rgba(40,25,15,0.18)'; ctx.lineWidth = 1.5;
        for(var q = 1; q <= 3; q++){ ctx.beginPath(); ctx.ellipse(kx, ky, 6 * q, 2.5 * q, 0, 0, Math.PI * 2); ctx.stroke(); }
      }
    }, 1024, 256);
    var oakEdge = mat(0x54422f, 0.6);
    var deskTop = box(4, 0.1, 1.6, [oakEdge, oakEdge, new THREE.MeshStandardMaterial({ map:deskTex, roughness:0.6, metalness:0.05 }), oakEdge, oakEdge, oakEdge], 0, 0.95, -0.5);
    var metalDark = mat(0x1b1f2a, 0.4, 0.25);
    [[-1.85,-1.15],[1.85,-1.15],[-1.85,0.15],[1.85,0.15]].forEach(function(p){
      box(0.06, 0.9, 0.06, metalDark, p[0], 0.45, p[1]);
    });
    box(3.7, 0.04, 0.04, metalDark, 0, 0.3, -1.15);
    box(0.04, 0.04, 1.3, metalDark, -1.85, 0.3, -0.5);
    box(0.04, 0.04, 1.3, metalDark, 1.85, 0.3, -0.5);

    // drawer unit
    var drawerMat = mat(0x2a3145, 0.6);
    box(0.6, 0.55, 1.1, drawerMat, 1.45, 0.62, -0.55);
    [0.8, 0.62, 0.44].forEach(function(y){
      box(0.54, 0.16, 0.02, mat(0x323a52, 0.5), 1.45, y, 0.01);
      box(0.15, 0.015, 0.02, mat(col.accent, 0.4, 0.2), 1.45, y + 0.03, 0.03);
    });
    // PC tower
    box(0.22, 0.46, 0.42, mat(0x151821, 0.5, 0.2), -1.4, 0.23, -0.85);
    nocast(box(0.02, 0.3, 0.01, ledTeal, -1.34, 0.25, -0.635));

    /* ---------- chair ---------- */
    var chair = new THREE.Group();
    chair.position.set(0, 0, 0.55);
    chair.rotation.y = 0.15;
    scene.add(chair);
    var fabric = mat(0x2a3145, 0.9), chairDark = mat(0x14171f, 0.5, 0.2);
    put(new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.27, 0.09, 24), fabric), 0, 0.52, 0, chair);
    var chairBack = box(0.5, 0.55, 0.07, fabric, 0, 0.88, 0.27, chair);
    chairBack.rotation.x = 0.1;
    box(0.5, 0.015, 0.075, mat(col.accent, 0.5), 0, 0.275, 0, chairBack);
    put(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.32, 8), chairDark), 0, 0.32, 0, chair);
    for(var ci = 0; ci < 5; ci++){
      var ca = ci / 5 * Math.PI * 2;
      var arm = box(0.3, 0.03, 0.05, chairDark, Math.cos(ca) * 0.15, 0.09, Math.sin(ca) * 0.15, chair);
      arm.rotation.y = -ca;
      put(new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), chairDark), Math.cos(ca) * 0.3, 0.03, Math.sin(ca) * 0.3, chair);
    }
    [-1, 1].forEach(function(s){
      box(0.05, 0.03, 0.28, chairDark, s * 0.3, 0.72, 0.08, chair);
      box(0.03, 0.2, 0.03, chairDark, s * 0.3, 0.62, 0.15, chair);
    });

    /* ---------- monitor (projects) ---------- */
    var monitorGroup = new THREE.Group();
    var codeLines = [
      [['def ', '#c792ea'], ['listen', '#82aaff'], ['():', '#8b93a7']],
      [['    audio = ', '#8b93a7'], ['mic', '#6fd6c4'], ['.record()', '#8b93a7']],
      [['    text = ', '#8b93a7'], ['stt', '#6fd6c4'], ['(audio)', '#8b93a7']],
      [['    ', '#8b93a7'], ['return ', '#c792ea'], ['think(text)', '#e8b74b']],
      [['', '#8b93a7']],
      [['# TODO: ship it', '#5c6480']],
      [['while ', '#c792ea'], ['True', '#f78c6c'], [':', '#8b93a7']],
      [['    speak(', '#8b93a7'], ['listen', '#82aaff'], ['())', '#8b93a7']],
      [['    sleep(', '#8b93a7'], ['0.1', '#f78c6c'], [')', '#8b93a7']]
    ];
    var codeTotal = 0;
    codeLines.forEach(function(l){ l.forEach(function(s){ codeTotal += s[0].length; }); codeTotal += 1; });
    function drawScreen(ctx, w, h, typed, t){
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      var W = 512, H = 320;
      ctx.fillStyle = '#0b0d13'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#171b26'; ctx.fillRect(0, 0, W, 26);
      ['#ff5f56', '#ffbd2e', '#27c93f'].forEach(function(c, i){
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc(14 + i * 16, 13, 4.5, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = '#8b93a7'; ctx.font = '12px monospace'; ctx.fillText('voice_assistant.py \u2014 beam', 190, 17);
      ctx.fillStyle = '#10131a'; ctx.fillRect(0, 26, 96, H - 48);
      ctx.font = '11px monospace';
      [['v src', '#8b93a7'], ['  main.py', '#8b93a7'], ['  voice.py', '#e8b74b'], ['  utils.py', '#8b93a7'], ['> tests', '#8b93a7'], ['> docs', '#8b93a7']].forEach(function(r, i){
        ctx.fillStyle = r[1]; ctx.fillText(r[0], 8, 46 + i * 18);
      });
      ctx.font = '15px monospace';
      var rem = typed, cx = 132, cy = 52;
      for(var i = 0; i < codeLines.length; i++){
        var y = 52 + i * 22, x = 132;
        ctx.fillStyle = '#4a5268'; ctx.fillText(String(i + 1), 108, y);
        var segs = codeLines[i];
        for(var j = 0; j < segs.length; j++){
          var txt = segs[j][0], take = Math.min(txt.length, rem);
          if(take > 0){
            var part = txt.substr(0, take);
            ctx.fillStyle = segs[j][1]; ctx.fillText(part, x, y);
            x += ctx.measureText(part).width;
          }
          rem -= take;
          if(rem <= 0) break;
        }
        cx = x; cy = y;
        if(rem <= 0) break;
        rem -= 1;
      }
      if(Math.floor(t * 2) % 2 === 0){ ctx.fillStyle = '#e8b74b'; ctx.fillRect(cx + 1, cy - 13, 8, 17); }
      ctx.fillStyle = '#12312c'; ctx.fillRect(0, H - 22, W, 22);
      ctx.fillStyle = '#6fd6c4'; ctx.font = '11px monospace';
      ctx.fillText('\u25CF main    0 errors    Ln ' + Math.min(codeLines.length, Math.floor(cy / 22) - 1) + '    UTF-8    Python', 10, H - 8);
    }
    var screenTex = makeCanvasTexture(function(ctx, w, h){ drawScreen(ctx, w, h, codeTotal, 0); }, 1024, 640);
    var lastScr = -1;
    function updateScreen(t){
      if(reduceMotion || t - lastScr < 0.1) return;
      lastScr = t;
      var cyc = codeTotal / 14 + 3;
      var typed = Math.min(codeTotal, Math.floor((t % cyc) * 14));
      drawScreen(screenTex.image.getContext('2d'), 1024, 640, typed, t);
      screenTex.needsUpdate = true;
    }
    /* slim-bezel panel, glossy glass, matching stand */
    var MON_X = -1.0, MON_Z = -1.17;                  // panel centre; its front face is at MON_Z + 0.01
    var panelFront = MON_Z + 0.01;
    var bezelMat = new THREE.MeshStandardMaterial({ color:0x0b0d12, roughness:0.35 });
    var shellMat = new THREE.MeshStandardMaterial({ color:0x232838, roughness:0.45, metalness:0.15 });
    var panel = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.575, 0.02), [shellMat, shellMat, shellMat, shellMat, bezelMat, shellMat]);
    panel.position.set(MON_X, 1.3775, MON_Z);       // bottom edge ~9 cm above the desk, top edge at y = 1.665
    monitorGroup.add(panel);

    // the display itself: unlit, so the picture is not washed out by room lighting or fog
    var screenMat = new THREE.MeshBasicMaterial({ map:screenTex, color:0xf2f2f2, fog:false });
    var screen = nocast(new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.53), screenMat));
    screen.position.set(MON_X, 1.388, panelFront + 0.0015);
    monitorGroup.add(screen);

    // glass: soft diagonal reflection + darker corners
    var glassTex = makeCanvasTexture(function(ctx, w, h){
      var v = ctx.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, w * 0.65);
      v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.28)');
      ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.translate(w * 0.5, h * 0.5); ctx.rotate(-0.55);
      var g = ctx.createLinearGradient(-w * 0.15, 0, w * 0.15, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.075)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(-w * 0.15, -h, w * 0.3, h * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fillRect(w * 0.22, -h, w * 0.05, h * 2);
      ctx.restore();
    }, 256, 160);
    var glass = nocast(new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.53), new THREE.MeshBasicMaterial({ map:glassTex, transparent:true, depthWrite:false, fog:false })));
    glass.position.set(MON_X, 1.388, panelFront + 0.0035);
    monitorGroup.add(glass);

    // chin: small logo + power LED
    box(0.04, 0.004, 0.002, mat(0x6b7388, 0.4, 0.3), MON_X, 1.1065, panelFront + 0.001, monitorGroup);
    var monPwr = nocast(put(new THREE.Mesh(new THREE.SphereGeometry(0.0035, 8, 6), new THREE.MeshBasicMaterial({ color:0x00ff88 })), MON_X + 0.415, 1.1065, panelFront + 0.001, monitorGroup));

    // tapered back housing
    var monBackMat = new THREE.MeshStandardMaterial({ color:0x14171f, roughness:0.6 });
    box(0.5, 0.36, 0.035, monBackMat, MON_X, 1.3775, MON_Z - 0.0275, monitorGroup);
    box(0.34, 0.26, 0.015, monBackMat, MON_X, 1.3775, MON_Z - 0.0525, monitorGroup);

    // stand: oval base, neck and hinge, all lined up behind the panel
    var standMat = new THREE.MeshStandardMaterial({ color:0x8d95a8, roughness:0.4, metalness:0.25 });
    var standBase = cyl(0.13, 0.13, 0.012, standMat, MON_X, 1.006, MON_Z + 0.02, monitorGroup, 40);
    standBase.scale.set(1, 1, 0.85);
    cyl(0.03, 0.04, 0.02, standMat, MON_X, 1.022, MON_Z - 0.052, monitorGroup, 16);
    box(0.05, 0.3, 0.03, standMat, MON_X, 1.162, MON_Z - 0.052, monitorGroup);
    var monHinge = cyl(0.02, 0.02, 0.07, mat(0x2c344a, 0.5, 0.2), MON_X, 1.27, MON_Z - 0.052, monitorGroup, 16);
    monHinge.rotation.z = Math.PI / 2;
    scene.add(monitorGroup);
    registerInteractive(monitorGroup, 'projects');

    /* ---------- desk accessories ---------- */
    var kbBaseMat = new THREE.MeshStandardMaterial({ color:0x0b0d13, roughness:0.6, emissive:0x6fd6c4, emissiveIntensity:0.9 });
    box(0.46, 0.02, 0.17, kbBaseMat, -1.0, 1.01, -0.4);
    var kbRows = [
      [1,1,1,1,1,1,1,1,1,1,1,1,1,1.5],
      [1.5,1,1,1,1,1,1,1,1,1,1,1,1,1],
      [1.75,1,1,1,1,1,1,1,1,1,1,1.75],
      [2.25,1,1,1,1,1,1,1,1,1,1,2.25],
      [1.25,1.25,1.25,5.75,1.25,1.25,1.25,1.25]
    ];
    var keyCount = 0;
    kbRows.forEach(function(r){ keyCount += r.length; });
    var keys = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color:0xffffff, roughness:0.55 }), keyCount);
    var keyM = new THREE.Matrix4(), keyC = new THREE.Color(), keyI = 0, keyU = 0.0295;
    kbRows.forEach(function(row, ri){
      var kx = -1.0 - 14.5 * keyU / 2;
      row.forEach(function(w, ci){
        var kw = w * keyU;
        keyM.compose(new THREE.Vector3(kx + kw / 2, 1.026, -0.46 + ri * 0.03), new THREE.Quaternion(), new THREE.Vector3(kw - 0.004, 0.012, 0.026));
        keys.setMatrixAt(keyI, keyM);
        var kc = 0x232837;
        if(ri === 0 && ci === 0) kc = 0x2f7d72;
        if(ri === 2 && ci === row.length - 1) kc = 0x8a6a2c;
        if(ri === 4 && w > 5) kc = 0x2b3246;
        keyC.setHex(kc);
        keys.setColorAt(keyI, keyC);
        keyI++; kx += kw;
      });
    });
    keys.instanceMatrix.needsUpdate = true;
    keys.instanceColor.needsUpdate = true;
    keys.frustumCulled = false;
    scene.add(keys);
    // large desk mat (stitched border + faint grid/contour pattern) under keyboard and mouse
    var deskMatTex = makeCanvasTexture(function(ctx, w, h){
      var g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#1d2231'); g.addColorStop(1, '#141824');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(111,214,196,0.07)'; ctx.lineWidth = 1;
      for(var gx = 0; gx <= w; gx += 32){ ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for(var gy = 0; gy <= h; gy += 32){ ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(232,183,75,0.10)'; ctx.lineWidth = 2;
      for(var ei = 1; ei <= 5; ei++){ ctx.beginPath(); ctx.ellipse(w * 0.78, h * 0.42, 70 * ei, 44 * ei, -0.2, 0, Math.PI * 2); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(232,183,75,0.55)'; ctx.lineWidth = 3; ctx.setLineDash([14, 10]);
      ctx.strokeRect(14, 14, w - 28, h - 28); ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(139,147,167,0.7)'; ctx.font = 'bold 22px monospace'; ctx.textAlign = 'right';
      ctx.fillText('BEAM // DEV DESK', w - 34, h - 30);
    }, 1024, 341);
    var deskPadEdge = mat(0x151925, 0.95);
    box(1.2, 0.008, 0.4, [deskPadEdge, deskPadEdge, new THREE.MeshStandardMaterial({ map:deskMatTex, roughness:0.95 }), deskPadEdge, deskPadEdge, deskPadEdge], -0.8, 1.004, -0.42);

    // walnut wrist rest (rounded ends)
    var restMat = mat(0x5a4634, 0.55);
    box(0.42, 0.016, 0.07, restMat, -1.0, 1.016, -0.27);
    cyl(0.035, 0.035, 0.016, restMat, -1.21, 1.016, -0.27, null, 20);
    cyl(0.035, 0.035, 0.016, restMat, -0.79, 1.016, -0.27, null, 20);

    // mouse: shaped body, scroll wheel and teal underglow, sitting on the mat
    var mouse = new THREE.Group();
    mouse.position.set(-0.4, 1.008, -0.4);
    scene.add(mouse);
    var mouseBody = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), mat(0x1b1f2a, 0.35, 0.3));
    mouseBody.scale.set(1, 0.55, 1.5);
    put(mouseBody, 0, 0.0165, 0, mouse);
    var mouseWheel = cyl(0.005, 0.005, 0.004, mat(col.accent2, 0.4), 0, 0.0326, -0.014, mouse, 12);
    mouseWheel.rotation.z = Math.PI / 2;
    var mouseGlow = nocast(put(new THREE.Mesh(new THREE.TorusGeometry(0.027, 0.0012, 6, 24), ledTeal), 0, 0.002, 0, mouse));
    mouseGlow.rotation.x = -Math.PI / 2;
    mouseGlow.scale.set(1, 1.5, 1);
    var noteBook = box(0.2, 0.015, 0.28, mat(0x7a3e48, 0.8), -1.55, 1.008, -0.35);
    noteBook.rotation.y = 0.2;
    box(0.012, 0.017, 0.285, mat(0x14171f, 0.6), 0.065, 0, 0, noteBook);                 // elastic strap
    box(0.07, 0.0016, 0.04, mat(0xe9e6dc, 0.8), -0.03, 0.0083, -0.075, noteBook);        // cover label
    var pen = put(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.15, 8), mat(col.accent, 0.4)), -1.5, 1.022, -0.32);
    pen.rotation.z = Math.PI / 2; pen.rotation.y = 0.6;

    var mug = new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.06,0.13,16), new THREE.MeshStandardMaterial({ color: col.accent, roughness:0.5 }));
    mug.position.set(0.95, 1.065, -0.2);
    scene.add(mug);
    var mugHandle = put(new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.01, 8, 12, Math.PI), mat(col.accent, 0.5)), 1.015, 1.065, -0.2);
    mugHandle.rotation.z = -Math.PI / 2;

    var steamTex = makeCanvasTexture(function(ctx, w, h){
      var g = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w/2);
      g.addColorStop(0, 'rgba(255,255,255,0.6)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }, 64, 64);
    var steam = [];
    for(var si = 0; si < 4; si++){
      var ssp = new THREE.Sprite(new THREE.SpriteMaterial({ map:steamTex, transparent:true, depthWrite:false, opacity:0 }));
      ssp.scale.set(0.06, 0.06, 0.06);
      scene.add(ssp); steam.push(ssp);
    }

    // desk lamp
    put(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.03, 20), metalDark), 0.25, 1.015, -1.05);
    bar([0.25, 1.03, -1.05], [0.25, 1.5, -1.05], 0.012, metalDark);
    bar([0.25, 1.5, -1.05], [0.05, 1.58, -0.95], 0.012, metalDark);
    var lampJointMat = mat(0x2c344a, 0.4, 0.4);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), lampJointMat), 0.25, 1.5, -1.05);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 8), lampJointMat), 0.05, 1.58, -0.95);
    var lampRing = put(new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.0025, 6, 32), mat(col.accent, 0.4, 0.3)), 0.25, 1.031, -1.05);
    lampRing.rotation.x = Math.PI / 2;
    var lampHead = new THREE.Group();
    lampHead.position.set(0.05, 1.58, -0.95);
    lampHead.rotation.set(-0.25, 0, -0.55);
    scene.add(lampHead);
    var shadeMesh = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.15, 20, 1, true), new THREE.MeshStandardMaterial({ color:col.accent, roughness:0.5, side:THREE.DoubleSide }));
    lampHead.add(shadeMesh);
    var bulb = nocast(new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshBasicMaterial({ color:0xfff1cf })));
    bulb.position.y = -0.05; lampHead.add(bulb);
    var lampSpot = new THREE.SpotLight(0xffd9a0, 1.6, 5, 0.75, 0.7, 1.6);
    lampSpot.position.set(0.03, 1.52, -0.92);
    lampSpot.target.position.set(-0.55, 1.0, -0.45);
    lampSpot.castShadow = true;
    lampSpot.shadow.mapSize.set(1024, 1024);
    lampSpot.shadow.bias = -0.0006;
    lampSpot.shadow.camera.near = 0.1;
    lampSpot.shadow.camera.far = 5;
    scene.add(lampSpot);
    scene.add(lampSpot.target);

    /* ---------- about book ---------- */
    var bookGroup = new THREE.Group();
    var bookTopTex = makeCanvasTexture(function(ctx,w,h){
      ctx.fillStyle = '#1e2330'; ctx.fillRect(0,0,w,h);
      ctx.strokeStyle = '#2a3040'; ctx.lineWidth = 6; ctx.strokeRect(3,3,w-6,h-6);
      ctx.fillStyle = '#e8b74b'; ctx.font = 'bold 34px monospace';
      ctx.fillText('about.md', 20, 60);
    }, 256, 160);
    var bookMat = new THREE.MeshStandardMaterial({ map: bookTopTex, roughness:0.6 });
    var bookSideMat = new THREE.MeshStandardMaterial({ color:0x171b26, roughness:0.7 });
    var bookMats = [bookSideMat,bookSideMat,bookMat,bookSideMat,bookSideMat,bookSideMat];
    var baseBook = box(0.46, 0.04, 0.36, mat(0x3a4a7a, 0.7), 1.25, 1.02, -0.55, bookGroup);
    baseBook.rotation.y = 0.1;
    var book = new THREE.Mesh(new THREE.BoxGeometry(0.42,0.05,0.32), bookMats);
    book.position.set(1.25, 1.065, -0.55);
    book.rotation.y = 0.25;
    bookGroup.add(book);
    scene.add(bookGroup);
    registerInteractive(bookGroup, 'about');

    /* ---------- plants ---------- */
    function makePlant(x, y, z, s){
      var g = new THREE.Group();
      put(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.11, 0.24, 14), mat(0x3a4256, 0.7)), 0, 0.12, 0, g);
      put(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 14), mat(0x1a120e, 1)), 0, 0.235, 0, g);
      var leafMats = [mat(0x3f6b52, 0.8), mat(0x4d8062, 0.8), mat(0x2f5642, 0.8)];
      var leafGeo = new THREE.SphereGeometry(0.5, 10, 8);
      for(var i = 0; i < 9; i++){
        var len = rnd(0.35, 0.6);
        var pivot = new THREE.Group();
        pivot.position.y = 0.24;
        pivot.rotation.order = 'YZX';
        pivot.rotation.y = i / 9 * Math.PI * 2 + rnd(-0.2, 0.2);
        pivot.rotation.z = rnd(0.35, 0.8);
        var leaf = new THREE.Mesh(leafGeo, leafMats[i % 3]);
        leaf.scale.set(0.16, len, 0.05);
        leaf.position.y = 0.5 * len;
        pivot.add(leaf);
        g.add(pivot);
      }
      g.position.set(x, y, z);
      g.scale.setScalar(s);
      scene.add(g);
      return g;
    }
    makePlant(-2.6, 0, 0.7, 1.0);
    makePlant(-4.3, 0, -3.0, 1.7);
    makePlant(1.75, 1.0, -1.0, 0.35);

    /* ---------- bookshelf on the left wall ---------- */
    var shelfMat = mat(0x3b2f2a, 0.7);
    var shelfX = -4.8;
    box(0.02, 2.1, 1.7, shelfMat, -4.965, 1.08, 0.2);
    box(0.35, 2.1, 0.04, shelfMat, shelfX, 1.08, -0.65);
    box(0.35, 2.1, 0.04, shelfMat, shelfX, 1.08, 1.05);
    var levels = [0.06, 0.56, 1.06, 1.56, 2.06];
    levels.forEach(function(y){ box(0.35, 0.04, 1.7, shelfMat, shelfX, y, 0.2); });
    var bookPalette = [0x2f5d62, 0xe8b74b, 0x6fd6c4, 0x7a3e48, 0x3a4a7a, 0x5b5f6e, 0x8a6a4a, 0xc9d1e0].map(function(c){ return mat(c, 0.7); });
    for(var lv = 0; lv < levels.length - 1; lv++){
      var zc = -0.6;
      while(zc < 0.98){
        if(Math.random() < 0.1){ zc += rnd(0.06, 0.16); continue; }
        var bt = rnd(0.03, 0.07), bh = rnd(0.26, 0.42);
        box(0.22, bh, bt, bookPalette[Math.floor(Math.random() * bookPalette.length)], shelfX + 0.02, levels[lv] + 0.02 + bh / 2, zc + bt / 2);
        zc += bt + 0.004;
      }
    }
    makePlant(shelfX, 2.08, 0.2, 0.5);

    /* ---------- floor lamp ---------- */
    put(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.03, 20), metalDark), 4.2, 0.015, -2.0);
    bar([4.2, 0.03, -2.0], [4.2, 1.5, -2.0], 0.012, metalDark);
    var shade = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.32, 20, 1, true),
      new THREE.MeshStandardMaterial({ color:0xf3d9a6, emissive:0xffc670, emissiveIntensity:0.7, side:THREE.DoubleSide, roughness:1 }));
    nocast(shade); put(shade, 4.2, 1.6, -2.0);
    var floorLampLight = new THREE.PointLight(0xffc670, 0.9, 5.5, 2);
    floorLampLight.position.set(4.2, 1.55, -2.0);
    scene.add(floorLampLight);

    /* ---------- skills hologram ---------- */
    var skillsTex = makeCanvasTexture(function(ctx, w, h){
      function rr(x, y, bw, bh, r){
        ctx.beginPath(); ctx.moveTo(x + r, y);
        ctx.arcTo(x + bw, y, x + bw, y + bh, r); ctx.arcTo(x + bw, y + bh, x, y + bh, r);
        ctx.arcTo(x, y + bh, x, y, r); ctx.arcTo(x, y, x + bw, y, r); ctx.closePath();
      }
      function row(label, items, y, color, dashed){
        ctx.font = '13px monospace'; ctx.fillStyle = '#8b93a7'; ctx.fillText(label, 20, y);
        ctx.font = '600 20px monospace';
        var x = 20;
        items.forEach(function(t){
          var tw = ctx.measureText(t).width + 24;
          rr(x, y + 8, tw, 32, 8);
          ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fill();
          ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.setLineDash(dashed ? [5, 4] : []); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = color; ctx.fillText(t, x + 12, y + 31);
          x += tw + 10;
        });
      }
      ctx.fillStyle = 'rgba(11,13,19,0.92)'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#6fd6c4'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, w - 4, h - 4);
      ctx.fillStyle = 'rgba(111,214,196,0.12)'; ctx.fillRect(4, 4, w - 8, 36);
      ['#ff5f57', '#febc2e', '#28c840'].forEach(function(c, i){
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc(24 + i * 18, 22, 5, 0, Math.PI * 2); ctx.fill();
      });
      ctx.font = '600 15px monospace'; ctx.fillStyle = '#8b93a7'; ctx.textAlign = 'center';
      ctx.fillText('skills.json', w / 2, 27); ctx.textAlign = 'left';
      row('languages', ['Python', 'C', 'HTML / CSS / JS'], 64, '#e8b74b', false);
      row('focus', ['Automation', 'AI tooling', 'Ollama'], 128, '#6fd6c4', false);
      row('learning', ['generators', 'decorators'], 192, '#8b93a7', true);
      ctx.fillStyle = '#28c840'; ctx.beginPath(); ctx.arc(30, 272, 6, 0, Math.PI * 2); ctx.fill();
      ctx.font = '600 18px monospace'; ctx.fillStyle = '#e7e9ee'; ctx.fillText('open to freelance', 46, 278);
    }, 512, 300);
    var skillsPanel = nocast(new THREE.Mesh(
      new THREE.PlaneGeometry(0.75, 0.44),
      new THREE.MeshStandardMaterial({ map: skillsTex, emissive:0xffffff, emissiveMap:skillsTex, emissiveIntensity:0.8, transparent:true, opacity:0.96, side:THREE.DoubleSide })
    ));
    skillsPanel.position.set(1.7, 2.05, -0.35);
    skillsPanel.rotation.y = -0.3;
    scene.add(skillsPanel);
    registerInteractive(skillsPanel, 'skills');
    // projector base + soft beam (not clickable, never blocks the raycaster)
    put(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.03, 20), metalDark), 1.7, 1.015, -0.35);
    nocast(put(new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.006, 8, 24), new THREE.MeshBasicMaterial({ color:col.accent2 })), 1.7, 1.032, -0.35)).rotation.x = Math.PI / 2;
    var beam = nocast(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.05, 1.0, 24, 1, true),
      new THREE.MeshBasicMaterial({ color:col.accent2, transparent:true, opacity:0.07, blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide })));
    put(beam, 1.7, 1.55, -0.35);

    /* ---------- contact door ---------- */
    var contactGroup = new THREE.Group();
    var doorWood = mat(0x232a3c, 0.6);
    var doorFrameMat = mat(0x2c344a, 0.5);
    box(1.1, 2.3, 0.05, doorWood, -2.6, 1.15, -3.575, contactGroup);
    box(0.8, 0.6, 0.012, mat(0x1c2233, 0.6), -2.6, 0.55, -3.545, contactGroup);
    box(0.8, 0.3, 0.012, mat(0x1c2233, 0.6), -2.6, 2.05, -3.545, contactGroup);
    box(0.08, 2.38, 0.07, doorFrameMat, -3.19, 1.19, -3.565, contactGroup);
    box(0.08, 2.38, 0.07, doorFrameMat, -2.01, 1.19, -3.565, contactGroup);
    box(1.26, 0.08, 0.07, doorFrameMat, -2.6, 2.34, -3.565, contactGroup);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), mat(col.accent, 0.3, 0.2)), -2.2, 1.05, -3.52, contactGroup);
    var doorTex = makeCanvasTexture(function(ctx,w,h){
      ctx.fillStyle = '#171b26'; ctx.fillRect(0,0,w,h);
      ctx.strokeStyle = '#e8b74b'; ctx.lineWidth = 6; ctx.strokeRect(4,4,w-8,h-8);
      ctx.fillStyle = '#e8b74b'; ctx.font = 'bold 22px monospace';
      ctx.fillText('contact.sh', 24, 46);
      ctx.fillStyle = '#8b93a7'; ctx.font = '16px monospace';
      ctx.fillText('$ ./contact.sh', 24, 78);
      ctx.fillText('--hire-me', 24, 100);
    }, 300, 200);
    var door = nocast(new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshStandardMaterial({ map: doorTex, roughness:0.6 })));
    door.position.set(-2.6, 1.55, -3.535);
    contactGroup.add(door);
    // warm light spilling under the door
    var doorLight = nocast(new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.35), new THREE.MeshBasicMaterial({ color:col.accent, transparent:true, opacity:0.22, depthWrite:false })));
    doorLight.rotation.x = -Math.PI / 2;
    put(doorLight, -2.6, 0.03, -3.4, contactGroup);
    scene.add(contactGroup);
    registerInteractive(contactGroup, 'contact');

    /* ---------- hotspots ---------- */
    var hotspotTex = makeCanvasTexture(function(ctx,w,h){
      var g = ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
      g.addColorStop(0,'rgba(232,183,75,1)');
      g.addColorStop(0.5,'rgba(232,183,75,0.5)');
      g.addColorStop(1,'rgba(232,183,75,0)');
      ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
    }, 64,64);
    var hotspotPositions = {
      projects: new THREE.Vector3(-1.0, 1.75, -1.14),
      about: new THREE.Vector3(1.25, 1.28, -0.55),
      skills: new THREE.Vector3(1.7, 2.45, -0.35),
      contact: new THREE.Vector3(-2.6, 2.5, -3.5)
    };
    var hotspots = {};
    Object.keys(hotspotPositions).forEach(function(key){
      var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: hotspotTex, transparent:true, depthTest:false }));
      sp.position.copy(hotspotPositions[key]);
      sp.scale.set(0.16,0.16,0.16);
      sp.renderOrder = 10;
      sp.userData.type = key;
      interactive.push(sp);
      scene.add(sp);
      hotspots[key] = sp;
    });

    /* ---------- floating code particles ---------- */
    var codeSprites = [];
    if(!reduceMotion){
      for(var pi = 0; pi < 16; pi++){
        var ptex = makeCanvasTexture(function(ctx, w, h){
          var strs = ['{ }','01','fn()','=>','::','[ ]','//'];
          var s = strs[Math.floor(Math.random()*strs.length)];
          ctx.font = '22px monospace';
          ctx.fillStyle = Math.random() > 0.5 ? 'rgba(111,214,196,0.45)' : 'rgba(232,183,75,0.35)';
          ctx.fillText(s, 4, 28);
        }, 80, 40);
        var psp = new THREE.Sprite(new THREE.SpriteMaterial({ map:ptex, transparent:true, depthWrite:false }));
        psp.position.set(rnd(-4.5, 4.5), rnd(0.4, 3.2), rnd(-3.2, 3.5));
        psp.scale.set(0.3,0.15,0.3);
        psp.userData.speed = 0.05 + Math.random()*0.08;
        scene.add(psp);
        codeSprites.push(psp);
      }
    }

    /* ---------- stars in the void ---------- */
    var starPos = [];
    for(var st = 0; st < 500; st++){
      var v = new THREE.Vector3(rnd(-1, 1), rnd(0.05, 1), rnd(-1, 1)).normalize().multiplyScalar(rnd(35, 60));
      starPos.push(v.x, v.y, v.z);
    }
    var starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    var stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color:0x9aa4c0, size:0.18, transparent:true, opacity:0.8, fog:false }));
    scene.add(stars);

    function animateExtras(t, dt){
      steam.forEach(function(s, i){
        var p = ((t * 0.22) + i / steam.length) % 1;
        s.position.set(0.95 + Math.sin(p * 7 + i * 2) * 0.018, 1.16 + p * 0.32, -0.2);
        var k = 0.05 + p * 0.09;
        s.scale.set(k, k, k);
        s.material.opacity = Math.min(1, p * 5) * (1 - p) * 0.45;
      });
      stars.rotation.y += dt * 0.004;
      animateDetails(t);
    }

    /* ================= extra details ================= */
    var cableMat = mat(0x0c0e14, 0.6);
    function tube(pts, r, m){
      var curve = new THREE.CatmullRomCurve3(pts.map(function(p){ return new THREE.Vector3(p[0], p[1], p[2]); }));
      var mesh = nocast(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, r, 6, false), m || cableMat));
      scene.add(mesh);
      return mesh;
    }
    function cyl(rt, rb, h, m, x, y, z, parent, seg){
      return put(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 16), m), x, y, z, parent);
    }

    /* --- cables, outlet, switch, doormat --- */
    tube([[-1.0, 1.05, -1.24], [-1.02, 0.85, -1.26], [-1.2, 0.6, -1.15], [-1.35, 0.42, -0.9]], 0.007);
    tube([[-1.4, 0.06, -1.05], [-1.35, 0.015, -1.8], [-1.15, 0.015, -2.8], [-1.02, 0.05, -3.3], [-1.0, 0.34, -3.575]], 0.008);
    var plateMat = mat(0x2c344a, 0.6);
    box(0.09, 0.13, 0.02, plateMat, -1.0, 0.35, -3.585);
    box(0.012, 0.03, 0.005, mat(0x0b0d13), -1.022, 0.35, -3.573);
    box(0.012, 0.03, 0.005, mat(0x0b0d13), -0.978, 0.35, -3.573);
    box(0.075, 0.12, 0.02, plateMat, -1.75, 1.3, -3.585);
    box(0.03, 0.055, 0.015, mat(0xc9d1e0, 0.5), -1.75, 1.3, -3.572);

    var matTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#2a2f3d'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#e8b74b'; ctx.lineWidth = 5; ctx.strokeRect(8, 8, w - 16, h - 16);
      ctx.fillStyle = '#e8b74b'; ctx.font = 'bold 26px monospace'; ctx.textAlign = 'center';
      ctx.fillText('HELLO, WORLD', w / 2, h / 2 + 9);
    }, 256, 128);
    var doormat = nocast(new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.45), new THREE.MeshStandardMaterial({ map:matTex, roughness:1 })));
    doormat.rotation.x = -Math.PI / 2;
    put(doormat, -2.6, 0.014, -2.95);

    /* --- desk details --- */
    nocast(box(3.9, 0.015, 0.015, ledTeal, 0, 0.89, 0.27));      // under-desk glow strip
    var spkMat = mat(0x14171f, 0.5, 0.2);
    [-1.62, -0.38].forEach(function(x){
      box(0.11, 0.2, 0.11, spkMat, x, 1.1, -1.0);
      nocast(put(new THREE.Mesh(new THREE.CircleGeometry(0.035, 20), mat(0x0b0d13, 0.8)), x, 1.07, -0.943));
      nocast(put(new THREE.Mesh(new THREE.CircleGeometry(0.012, 12), mat(col.accent, 0.4)), x, 1.15, -0.943));
    });
    box(0.07, 0.025, 0.03, mat(0x0b0d13, 0.4), -1.0, 1.6775, -1.17);   // webcam
    nocast(put(new THREE.Mesh(new THREE.SphereGeometry(0.004, 6, 6), new THREE.MeshBasicMaterial({ color:0x00ff88 })), -0.98, 1.6775, -1.154));

    // rubber duck (debugging companion)
    var duck = new THREE.Group();
    duck.position.set(-0.72, 1.665, -1.17);
    duck.rotation.y = -1.0;
    scene.add(duck);
    var yellow = mat(0xf2c94c, 0.6);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 10), yellow), 0, 0.03, 0, duck).scale.set(1.2, 0.9, 1);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 10), yellow), 0.02, 0.065, 0, duck);
    box(0.02, 0.008, 0.016, mat(0xe8873b, 0.6), 0.042, 0.062, 0, duck);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.004, 6, 6), mat(0x000000)), 0.033, 0.072, 0.012, duck);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.004, 6, 6), mat(0x000000)), 0.033, 0.072, -0.012, duck);

    // headphones on a stand (detailed gaming-style headset)
    var hp = new THREE.Group();
    hp.position.set(-1.85, 1.0, -0.7);
    hp.rotation.y = 0.4;
    scene.add(hp);
    var hpPlastic = mat(0x232838, 0.45, 0.15);
    var hpPlate = mat(0x2f364a, 0.4, 0.3);
    var hpMetal = mat(0x8b93a7, 0.35, 0.5);
    var hpCushion = mat(0x161a26, 0.95);
    var hpFoam = mat(0x0b0d13, 1);
    var hpAmber = mat(col.accent, 0.4, 0.2);
    var hpLed = new THREE.MeshStandardMaterial({ color:0x000000, emissive:col.accent2, emissiveIntensity:1.2 });
    function hpTube(pts, r, m){
      var c = new THREE.CatmullRomCurve3(pts.map(function(p){ return new THREE.Vector3(p[0], p[1], p[2]); }));
      var mesh = new THREE.Mesh(new THREE.TubeGeometry(c, 32, r, 6, false), m);
      hp.add(mesh); return mesh;
    }

    // stand: weighted base with glowing ring, collar, stem and soft rest
    cyl(0.06, 0.066, 0.02, metalDark, 0, 0.01, 0, hp, 28);
    var standRing = nocast(put(new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.0025, 6, 36), hpLed), 0, 0.0215, 0, hp));
    standRing.rotation.x = Math.PI / 2;
    cyl(0.011, 0.014, 0.03, metalDark, 0, 0.035, 0, hp, 12);
    bar([0, 0.05, 0], [0, 0.222, 0], 0.006, hpMetal, hp);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 8), hpCushion), 0, 0.224, 0, hp);

    // headband: outer band, amber stripe, padded underside
    var bandY = 0.155;
    put(new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.011, 8, 40, Math.PI), hpPlastic), 0, bandY, 0, hp);
    var bandStripe = put(new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.003, 6, 32, 1.6), hpAmber), 0, bandY, 0.0102, hp);
    bandStripe.rotation.z = Math.PI / 2 - 0.8;
    var bandPad = put(new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.014, 8, 24, 1.3), hpCushion), 0, bandY, 0, hp);
    bandPad.rotation.z = Math.PI / 2 - 0.65;
    bandPad.scale.z = 1.5;

    // ear cups, sliders and yokes
    function buildCup(s){
      box(0.012, 0.04, 0.018, hpMetal, s * 0.1, 0.145, 0, hp);                 // height slider
      var yoke = put(new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.0035, 6, 24, Math.PI), hpMetal), s * 0.104, 0.108, 0, hp);
      yoke.rotation.y = Math.PI / 2;                                             // fork over the cup
      var cup = new THREE.Group();
      cup.position.set(s * 0.104, 0.108, 0);
      hp.add(cup);
      cyl(0.042, 0.042, 0.03, hpPlastic, 0, 0, 0, cup, 32).rotation.z = Math.PI / 2;               // shell
      cyl(0.037, 0.037, 0.006, hpPlate, s * 0.017, 0, 0, cup, 32).rotation.z = Math.PI / 2;        // face plate
      var ring = put(new THREE.Mesh(new THREE.TorusGeometry(0.0375, 0.0025, 6, 32), hpAmber), s * 0.021, 0, 0, cup);
      ring.rotation.y = Math.PI / 2;                                                               // amber ring
      var logo = cyl(0.013, 0.013, 0.004, hpLed, s * 0.021, 0, 0, cup, 20);                        // glowing logo
      logo.rotation.z = Math.PI / 2; nocast(logo);
      for(var v = -1; v <= 1; v++){                                                                // vent slots
        box(0.002, 0.0025, 0.018, hpFoam, s * 0.0215, -0.026 + v * 0.006, 0, cup);
      }
      var pad = put(new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.011, 10, 32), hpCushion), -s * 0.022, 0, 0, cup);
      pad.rotation.y = Math.PI / 2; pad.scale.z = 0.8;                                             // ear pad
      cyl(0.03, 0.03, 0.004, hpFoam, -s * 0.024, 0, 0, cup, 24).rotation.z = Math.PI / 2;          // inner foam
    }
    buildCup(-1);
    buildCup(1);

    // boom microphone on the left cup
    cyl(0.008, 0.008, 0.006, hpMetal, -0.126, 0.098, 0.01, hp, 12).rotation.z = Math.PI / 2;
    hpTube([[-0.128, 0.098, 0.01], [-0.134, 0.09, 0.05], [-0.122, 0.07, 0.09], [-0.097, 0.058, 0.105]], 0.0032, hpPlastic);
    var micTip = put(new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), hpFoam), -0.093, 0.056, 0.108, hp);
    micTip.scale.set(1, 1, 1.4);

    // cable from the right cup, lying on the desk, ending in a USB-C plug
    put(new THREE.Mesh(new THREE.SphereGeometry(0.005, 8, 6), hpPlastic), 0.104, 0.066, 0, hp);
    hpTube([[0.104, 0.066, 0.0], [0.11, 0.04, 0.01], [0.12, 0.008, 0.03], [0.14, 0.005, 0.09], [0.2, 0.005, 0.13], [0.26, 0.005, 0.1], [0.29, 0.005, 0.11]], 0.0025, cableMat);
    var plug = box(0.014, 0.007, 0.03, hpMetal, 0.3, 0.005, 0.125, hp);
    plug.rotation.y = 0.5;

    // phone
    var phone = new THREE.Group();
    phone.position.set(0.1, 1.0, -0.3);
    phone.rotation.y = 0.4;
    scene.add(phone);
    box(0.1, 0.01, 0.18, mat(0xd5dae6, 0.55, 0.1), 0, 0.005, 0, phone);                  // wireless charger pad
    nocast(box(0.04, 0.002, 0.004, ledTeal, 0, 0.0101, 0.084, phone));
    box(0.07, 0.008, 0.14, mat(0x0b0d13, 0.3, 0.3), 0, 0.014, 0, phone);
    var phoneTex = makeCanvasTexture(function(ctx, w, h){
      var g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#1d4e5a'); g.addColorStop(1, '#2a2f5a');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 22px monospace'; ctx.textAlign = 'center';
      ctx.fillText('09:41', w / 2, 40);
    }, 64, 128);
    var phoneScr = nocast(new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.125), new THREE.MeshBasicMaterial({ map:phoneTex })));
    phoneScr.rotation.x = -Math.PI / 2;
    put(phoneScr, 0, 0.0185, 0, phone);

    // pencil cup
    var cupMat = new THREE.MeshStandardMaterial({ color:0x3a4256, roughness:0.6, side:THREE.DoubleSide });
    cyl(0.045, 0.04, 0.11, cupMat, 0.6, 1.055, -1.1, null, 16);
    cyl(0.04, 0.04, 0.01, cupMat, 0.6, 1.005, -1.1, null, 16);
    [[0.01, 0.18, col.accent], [-0.015, 0.16, col.accent2], [0.0, 0.2, 0xe7e9ee], [0.02, 0.15, 0x7a3e48]].forEach(function(p, i){
      bar([0.6 + p[0] * 0.3, 1.03, -1.1 + (i - 1.5) * 0.01], [0.6 + p[0], 1.0 + p[1] + 0.05, -1.1 + (i - 1.5) * 0.02], 0.004, mat(p[2], 0.5));
    });

    // succulent in a ceramic pot
    var succ = new THREE.Group();
    succ.position.set(1.78, 1.0, -1.02);
    scene.add(succ);
    cyl(0.045, 0.034, 0.06, mat(0xe9e6dc, 0.75), 0, 0.03, 0, succ, 20);
    cyl(0.042, 0.042, 0.004, mat(0x2a1a10, 1), 0, 0.059, 0, succ, 20);
    var succMats = [mat(0x4d8062, 0.7), mat(0x6fae88, 0.7), mat(0x3f6b52, 0.7)];
    var succGeo = new THREE.SphereGeometry(0.5, 8, 6);
    [[8, 0.95, 0.05, 0.0], [6, 0.5, 0.045, 0.6], [3, 0.12, 0.035, 0.3]].forEach(function(ring, ringIdx){
      for(var sl = 0; sl < ring[0]; sl++){
        var succPivot = new THREE.Group();
        succPivot.position.y = 0.06;
        succPivot.rotation.order = 'YZX';
        succPivot.rotation.y = sl / ring[0] * Math.PI * 2 + ring[3];
        succPivot.rotation.z = ring[1];
        var succLeaf = new THREE.Mesh(succGeo, succMats[(sl + ringIdx) % 3]);
        var succLen = ring[2] + 0.015;
        succLeaf.scale.set(0.022, succLen, 0.009);
        succLeaf.position.y = succLen * 0.5;
        succPivot.add(succLeaf);
        succ.add(succPivot);
      }
    });

    /* --- whiteboard on the left wall --- */
    var wbTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#d9dee6'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#2a3145'; ctx.fillStyle = '#2a3145';
      ctx.font = 'bold 34px monospace'; ctx.fillText('STATICS // 3D EQUILIBRIUM', 30, 56);
      function arrow(x1, y1, x2, y2, color){
        ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        var a = Math.atan2(y2 - y1, x2 - x1);
        ctx.beginPath(); ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - 20 * Math.cos(a - 0.4), y2 - 20 * Math.sin(a - 0.4));
        ctx.lineTo(x2 - 20 * Math.cos(a + 0.4), y2 - 20 * Math.sin(a + 0.4));
        ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = '#2a3145'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(70, 330); ctx.lineTo(520, 330); ctx.stroke();
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(70, 334); ctx.lineTo(42, 388); ctx.lineTo(98, 388); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.arc(520, 350, 16, 0, Math.PI * 2); ctx.stroke();
      arrow(300, 180, 300, 320, '#c0392b');
      arrow(70, 500, 70, 400, '#2f7d72');
      arrow(520, 500, 520, 372, '#2f7d72');
      ctx.fillStyle = '#c0392b'; ctx.font = 'bold 28px monospace'; ctx.fillText('F = 500 N', 315, 200);
      ctx.fillStyle = '#2f7d72'; ctx.fillText('Ay', 90, 470); ctx.fillText('By', 540, 470);
      ctx.fillStyle = '#2a3145'; ctx.font = '30px monospace';
      ['\u03A3Fx = 0', '\u03A3Fy = 0', '\u03A3M_A = 0', '=> By = F\u00B7a / L'].forEach(function(t, i){ ctx.fillText(t, 640, 150 + i * 56); });
      ctx.save(); ctx.translate(800, 470); ctx.rotate(-0.06);
      ctx.fillStyle = '#f6d55c'; ctx.fillRect(0, 0, 170, 130);
      ctx.fillStyle = '#4a3f10'; ctx.font = 'bold 22px monospace'; ctx.fillText('check', 14, 48); ctx.fillText('assumptions!', 14, 84);
      ctx.restore();
      ctx.save(); ctx.translate(620, 500); ctx.rotate(0.05);
      ctx.fillStyle = '#f28ab2'; ctx.fillRect(0, 0, 140, 110);
      ctx.fillStyle = '#4a1530'; ctx.font = 'bold 22px monospace'; ctx.fillText('exam', 14, 46); ctx.fillText('friday', 14, 78);
      ctx.restore();
    }, 1024, 640);
    var wbFrameMat = mat(0xc9d1e0, 0.5, 0.2);
    box(0.03, 0.97, 1.47, wbFrameMat, -4.985, 1.9, -2.3);
    var wbPlane = nocast(new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.875), new THREE.MeshStandardMaterial({ map:wbTex, roughness:0.4 })));
    wbPlane.rotation.y = Math.PI / 2;
    put(wbPlane, -4.966, 1.9, -2.3);
    box(0.06, 0.025, 0.6, wbFrameMat, -4.95, 1.4, -2.3);
    [[0xc0392b, -2.15], [0x2f7d72, -2.3], [0x1b1f2a, -2.45]].forEach(function(mk){
      var marker = cyl(0.009, 0.009, 0.12, mat(mk[0], 0.5), -4.945, 1.425, mk[1], null, 8);
      marker.rotation.x = Math.PI / 2;
    });

    /* --- armchair + side table with candle --- */
    var armchair = new THREE.Group();
    armchair.position.set(3.7, 0, 1.3);
    armchair.rotation.y = -Math.PI / 2 - 0.15;
    scene.add(armchair);
    var sofaMat = mat(0x2f3b52, 0.95), cushionMat = mat(0x3a4763, 0.95), legWood = mat(0x3b2f2a, 0.6);
    box(0.8, 0.18, 0.75, sofaMat, 0, 0.26, 0, armchair);
    box(0.62, 0.12, 0.6, cushionMat, 0, 0.41, 0.05, armchair);
    box(0.8, 0.6, 0.16, sofaMat, 0, 0.62, -0.31, armchair);
    box(0.62, 0.42, 0.1, cushionMat, 0, 0.6, -0.2, armchair);
    [-1, 1].forEach(function(s){ box(0.14, 0.34, 0.75, sofaMat, s * 0.33, 0.4, 0, armchair); });
    [[-0.32, -0.3], [0.32, -0.3], [-0.32, 0.3], [0.32, 0.3]].forEach(function(p){
      cyl(0.025, 0.02, 0.15, legWood, p[0], 0.075, p[1], armchair, 8);
    });
    var pillowTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#e8b74b'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#6fd6c4';
      for(var s = -h; s < w; s += 40){ ctx.beginPath(); ctx.moveTo(s, h); ctx.lineTo(s + 20, h); ctx.lineTo(s + 20 + h, 0); ctx.lineTo(s + h, 0); ctx.closePath(); ctx.fill(); }
    }, 128, 128);
    var pillowSide = mat(0xc99a3a, 0.9);
    var pillow = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.07), [pillowSide, pillowSide, pillowSide, pillowSide, new THREE.MeshStandardMaterial({ map:pillowTex, roughness:0.9 }), pillowSide]);
    pillow.position.set(0.18, 0.62, -0.1);
    pillow.rotation.set(-0.25, 0.3, 0.15);
    armchair.add(pillow);

    cyl(0.24, 0.24, 0.03, mat(0x3b2f2a, 0.5), 4.4, 0.55, 0.25, null, 24);
    bar([4.4, 0.03, 0.25], [4.4, 0.54, 0.25], 0.015, metalDark);
    cyl(0.14, 0.15, 0.03, metalDark, 4.4, 0.015, 0.25, null, 20);
    box(0.16, 0.025, 0.12, mat(0x7a3e48, 0.8), 4.32, 0.5775 + 0.0, 0.3).rotation.y = 0.5;
    box(0.15, 0.025, 0.11, mat(0x2f5d62, 0.8), 4.32, 0.6025, 0.3).rotation.y = 0.2;
    cyl(0.03, 0.03, 0.09, mat(0xf0e6d0, 0.8), 4.5, 0.61, 0.2, null, 12);
    var flameTex = makeCanvasTexture(function(ctx, w, h){
      var g = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w/2);
      g.addColorStop(0, 'rgba(255,240,180,1)'); g.addColorStop(0.4, 'rgba(255,170,60,0.7)'); g.addColorStop(1, 'rgba(255,120,20,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }, 64, 64);
    var flame = new THREE.Sprite(new THREE.SpriteMaterial({ map:flameTex, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false }));
    flame.position.set(4.5, 0.69, 0.2);
    flame.scale.set(0.06, 0.09, 0.06);
    scene.add(flame);

    /* --- sleeping cat on the rug --- */
    var cat = new THREE.Group();
    cat.position.set(1.5, 0.02, 0.85);
    cat.rotation.y = 0.6;
    scene.add(cat);
    var furMat = mat(0x8a5a3a, 0.95), furDark = mat(0x5e3b26, 0.95);
    var catBody = put(new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), furMat), 0, 0.11, 0, cat);
    catBody.scale.set(0.2, 0.11, 0.15);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), furMat), 0.2, 0.09, 0.06, cat);
    var ear1 = cyl(0.02, 0.0, 0.05, furDark, 0.19, 0.16, 0.03, cat, 4);
    var ear2 = cyl(0.02, 0.0, 0.05, furDark, 0.21, 0.16, 0.09, cat, 4);
    put(new THREE.Mesh(new THREE.SphereGeometry(0.01, 6, 6), mat(0xd98ca0, 0.7)), 0.272, 0.085, 0.07, cat);
    var tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.18, 0.05, 0.05), new THREE.Vector3(-0.28, 0.04, 0.12),
      new THREE.Vector3(-0.25, 0.04, 0.22), new THREE.Vector3(-0.1, 0.04, 0.2)
    ]);
    cat.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 20, 0.025, 8, false), furDark));
    for(var sk = 0; sk < 3; sk++){
      var stripe = put(new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), furDark), -0.06 + sk * 0.07, 0.15, 0, cat);
      stripe.scale.set(0.012, 0.03, 0.14);
    }

    /* --- floor books, bin --- */
    [[0x2f5d62, 0.025, 0.1], [0x7a3e48, 0.075, -0.15], [0xe8b74b, 0.115, 0.3]].forEach(function(b){
      box(0.3, 0.05, 0.22, mat(b[0], 0.7), -4.2, b[1], 1.6).rotation.y = b[2];
    });
    var binMat = new THREE.MeshStandardMaterial({ color:0x2a3145, roughness:0.7, side:THREE.DoubleSide });
    cyl(0.13, 0.1, 0.3, binMat, -2.4, 0.15, -0.9, null, 16);
    cyl(0.1, 0.1, 0.01, binMat, -2.4, 0.005, -0.9, null, 16);
    [[-0.03, 0.02], [0.04, -0.03], [0.02, 0.05]].forEach(function(p){
      put(new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat(0xe7e9ee, 0.9)), -2.4 + p[0], 0.29, -0.9 + p[1]);
    });

    /* --- fairy lights --- */
    var bulbA = new THREE.MeshStandardMaterial({ color:0x000000, emissive:0xffd9a0, emissiveIntensity:1.2 });
    var bulbB = new THREE.MeshStandardMaterial({ color:0x000000, emissive:col.accent2, emissiveIntensity:1.2 });
    var bulbGeo = new THREE.SphereGeometry(0.026, 8, 6);
    function fairySwag(p0, p1, sag, count){
      var pts = [];
      for(var i = 0; i <= 12; i++){
        var s = i / 12;
        pts.push([p0[0] + (p1[0] - p0[0]) * s, p0[1] + (p1[1] - p0[1]) * s - sag * Math.sin(Math.PI * s), p0[2] + (p1[2] - p0[2]) * s]);
      }
      tube(pts, 0.004);
      for(var b = 1; b <= count; b++){
        var t2 = b / (count + 1);
        var bulb2 = nocast(new THREE.Mesh(bulbGeo, b % 2 ? bulbA : bulbB));
        put(bulb2,
          p0[0] + (p1[0] - p0[0]) * t2,
          p0[1] + (p1[1] - p0[1]) * t2 - sag * Math.sin(Math.PI * t2) - 0.03,
          p0[2] + (p1[2] - p0[2]) * t2);
      }
    }
    var fx = [-4.8, -2.57, -0.33, 1.9];
    for(var fi = 0; fi < 3; fi++) fairySwag([fx[fi], 3.2, -3.55], [fx[fi + 1], 3.2, -3.55], 0.12, 5);
    fairySwag([-4.94, 3.2, -3.4], [-4.94, 3.2, 0.45], 0.12, 6);
    fairySwag([-4.94, 3.2, 0.45], [-4.94, 3.2, 4.3], 0.12, 6);

    function animateDetails(t){
      bulbA.emissiveIntensity = 1.0 + 0.6 * Math.sin(t * 2.1);
      bulbB.emissiveIntensity = 1.0 + 0.6 * Math.sin(t * 2.1 + Math.PI);
      catBody.scale.y = 0.11 * (1 + 0.06 * Math.sin(t * 1.6));
      var f = 1 + Math.sin(t * 13) * 0.08 + Math.sin(t * 7.3) * 0.06;
      flame.scale.set(0.06 * f, 0.09 * f, 0.06);
      animateMore(t);
    }

    /* ================= second detail pass ================= */

    /* --- mug: coffee surface + cork coaster --- */
    mug.position.y += 0.008;
    mugHandle.position.y += 0.008;
    var coffee = nocast(new THREE.Mesh(new THREE.CircleGeometry(0.062, 20), new THREE.MeshStandardMaterial({ color:0x2a1a10, roughness:0.15 })));
    coffee.rotation.x = -Math.PI / 2;
    put(coffee, 0.95, 1.1385, -0.2);
    cyl(0.09, 0.09, 0.008, mat(0x8a6a4a, 0.9), 0.95, 1.004, -0.2, null, 24);


    /* --- engineering corner: dev board, breadboard, multimeter --- */
    var boardG = new THREE.Group();
    boardG.position.set(0.72, 1.0, -0.72);
    boardG.rotation.y = 0.3;
    scene.add(boardG);
    var blackPlastic = mat(0x14171f, 0.6);
    box(0.13, 0.006, 0.095, mat(0x0f5c62, 0.5), 0, 0.005, 0, boardG);
    box(0.035, 0.014, 0.03, mat(0x8b93a7, 0.35, 0.4), -0.055, 0.015, -0.028, boardG);
    box(0.02, 0.012, 0.03, blackPlastic, -0.058, 0.014, 0.03, boardG);
    box(0.06, 0.005, 0.008, blackPlastic, 0.0, 0.0105, -0.04, boardG);
    box(0.06, 0.005, 0.008, blackPlastic, 0.0, 0.0105, 0.04, boardG);
    box(0.036, 0.006, 0.011, blackPlastic, 0.02, 0.011, 0.0, boardG);
    var boardLedBlink = new THREE.MeshStandardMaterial({ color:0x000000, emissive:col.accent, emissiveIntensity:1.5 });
    var boardLedOn = new THREE.MeshStandardMaterial({ color:0x000000, emissive:0x3cff9a, emissiveIntensity:1.2 });
    nocast(box(0.006, 0.004, 0.006, boardLedBlink, 0.05, 0.0105, -0.012, boardG));
    nocast(box(0.006, 0.004, 0.006, boardLedOn, 0.05, 0.0105, 0.012, boardG));
    cyl(0.005, 0.005, 0.005, mat(0xc0392b, 0.5), -0.03, 0.0105, 0.0, boardG, 10);

    var bbTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#e9e6dc'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#c0392b'; ctx.fillRect(8, 10, w - 16, 3); ctx.fillRect(8, h - 19, w - 16, 3);
      ctx.fillStyle = '#2c6fb0'; ctx.fillRect(8, 16, w - 16, 3); ctx.fillRect(8, h - 13, w - 16, 3);
      ctx.fillStyle = '#3a3f4d';
      for(var xx = 12; xx < w - 8; xx += 8){ for(var yy = 24; yy < h - 26; yy += 8){ ctx.fillRect(xx, yy, 3, 3); } }
      ctx.fillStyle = '#d3cfc2'; ctx.fillRect(8, h / 2 - 2, w - 16, 4);
    }, 256, 96);
    var bbSide = mat(0xd3cfc2, 0.8);
    var bb = box(0.16, 0.008, 0.06, [bbSide, bbSide, new THREE.MeshStandardMaterial({ map:bbTex, roughness:0.7 }), bbSide, bbSide, bbSide], 0.5, 1.004, -0.62);
    bb.rotation.y = -0.15;
    var bbLeds = [];
    [[0x7a1f1f, 0xff4d4d, 0.46], [0x1f5a2f, 0x3cff9a, 0.5], [0x6a5010, 0xffc44d, 0.54]].forEach(function(l){
      var lm = new THREE.MeshStandardMaterial({ color:l[0], emissive:l[1], emissiveIntensity:1.2, roughness:0.3 });
      bbLeds.push(lm);
      var lmesh = nocast(put(new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), lm), l[2], 1.012, -0.622));
      lmesh.scale.y = 0.9;
    });
    tube([[0.575, 1.009, -0.615], [0.62, 1.038, -0.66], [0.69, 1.013, -0.7]], 0.0018, mat(col.accent, 0.5));
    tube([[0.56, 1.009, -0.64], [0.63, 1.03, -0.7], [0.735, 1.013, -0.75]], 0.0018, mat(col.accent2, 0.5));
    tube([[0.44, 1.009, -0.6], [0.5, 1.032, -0.55], [0.56, 1.009, -0.6]], 0.0018, mat(0xe7e9ee, 0.5));

    var meterTex = makeCanvasTexture(function(ctx, w, h){ drawMeter(ctx, w, h, '12.04'); }, 128, 64);
    function drawMeter(ctx, w, h, v){
      ctx.fillStyle = '#0d2a25'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#6fd6c4'; ctx.font = 'bold 34px monospace'; ctx.fillText(v, 8, 44);
      ctx.font = '16px monospace'; ctx.fillText('V', 104, 44);
    }
    var meter = new THREE.Group();
    meter.position.set(1.4, 1.079, -1.12);
    meter.rotation.set(-0.25, -0.3, 0);
    scene.add(meter);
    box(0.08, 0.15, 0.035, mat(0xd99a1e, 0.7), 0, 0, 0, meter);
    box(0.062, 0.13, 0.005, mat(0x2b3040, 0.6), 0, 0, 0.019, meter);
    nocast(put(new THREE.Mesh(new THREE.PlaneGeometry(0.048, 0.024), new THREE.MeshBasicMaterial({ map:meterTex })), 0, 0.045, 0.0225, meter));
    var dial = cyl(0.02, 0.02, 0.008, mat(0x14171f, 0.5), 0, -0.01, 0.023, meter, 20);
    dial.rotation.x = Math.PI / 2;
    box(0.003, 0.016, 0.003, mat(0xe7e9ee, 0.5), 0.004, 0.0, 0.028, meter).rotation.z = -0.6;
    [-0.018, 0, 0.018].forEach(function(x){
      cyl(0.005, 0.005, 0.004, mat(x === 0 ? 0xc0392b : 0x0b0d13, 0.5), x, -0.055, 0.022, meter, 10).rotation.x = Math.PI / 2;
    });
    var lastMeter = -1;
    function updateMeter(t){
      if(t - lastMeter < 0.6) return;
      lastMeter = t;
      drawMeter(meterTex.image.getContext('2d'), 128, 64, (12.04 + (Math.random() - 0.5) * 0.03).toFixed(2));
      meterTex.needsUpdate = true;
    }

    // energy drink can
    var canTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#12151d'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#6fd6c4'; ctx.fillRect(0, h * 0.28, w, h * 0.12);
      ctx.fillStyle = '#e8b74b'; ctx.fillRect(0, h * 0.40, w, h * 0.05);
      ctx.fillStyle = '#e7e9ee'; ctx.font = 'bold 34px monospace'; ctx.textAlign = 'center';
      ctx.fillText('VOLT', w / 2, h * 0.75);
    }, 128, 128);
    var canMetal = mat(0xb9c0cf, 0.3, 0.3);
    var canMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.12, 20), [new THREE.MeshStandardMaterial({ map:canTex, roughness:0.35 }), canMetal, canMetal]);
    put(canMesh, -0.08, 1.06, -0.95);
    box(0.014, 0.002, 0.008, canMetal, -0.08, 1.121, -0.95);

    // power strip on the floor under the desk
    box(0.3, 0.03, 0.07, mat(0xe7e9ee, 0.6), -0.55, 0.015, -1.0);
    [-0.09, -0.03, 0.03, 0.09].forEach(function(x){ box(0.03, 0.004, 0.04, blackPlastic, -0.55 + x, 0.031, -1.0); });
    nocast(box(0.008, 0.004, 0.008, boardLedOn, -0.68, 0.031, -0.975));
    tube([[-0.7, 0.02, -1.0], [-1.0, 0.015, -0.95], [-1.32, 0.05, -0.88]], 0.006);

    /* --- back wall: floating shelf with globe, books, trophy, succulent --- */
    var shelfOak = mat(0x6b5540, 0.6);
    box(1.1, 0.035, 0.22, shelfOak, -4.05, 2.0, -3.49);
    box(0.03, 0.09, 0.14, hpMetal, -4.5, 1.94, -3.52);
    box(0.03, 0.09, 0.14, hpMetal, -3.6, 1.94, -3.52);
    var globeTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#1d4e7a'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#3f7d52';
      for(var gi = 0; gi < 14; gi++){ ctx.beginPath(); ctx.ellipse(rnd(0, w), rnd(h * 0.2, h * 0.8), rnd(10, 34), rnd(8, 20), rnd(0, 3), 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1;
      for(var gx = 0; gx < w; gx += w / 12){ ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for(var gy = 0; gy < h; gy += h / 6){ ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
    }, 256, 128);
    var globe = new THREE.Group();
    globe.position.set(-4.45, 2.0175, -3.49);
    scene.add(globe);
    cyl(0.05, 0.055, 0.012, metalDark, 0, 0.006, 0, globe, 20);
    bar([0, 0.012, 0], [0, 0.05, 0], 0.006, hpMetal, globe);
    var gArc = put(new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.004, 6, 24, Math.PI), hpMetal), 0, 0.14, 0, globe);
    gArc.rotation.z = Math.PI / 2;
    var gBall = put(new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14), new THREE.MeshStandardMaterial({ map:globeTex, roughness:0.5 })), 0, 0.14, 0, globe);
    gBall.rotation.z = 0.4;
    [[0x2f5d62, 0.028, 0.16], [0x7a3e48, 0.024, 0.13], [0x3a4a7a, 0.03, 0.15]].forEach(function(b, i){
      box(b[1], b[2], 0.12, mat(b[0], 0.7), -3.98 + i * 0.03, 2.0175 + b[2] / 2, -3.49);
    });
    var goldMat = mat(0xd4a936, 0.3, 0.2);
    box(0.06, 0.012, 0.06, mat(0x2a1d14, 0.6), -3.68, 2.0235, -3.49);
    cyl(0.008, 0.012, 0.04, goldMat, -3.68, 2.05, -3.49, null, 10);
    cyl(0.038, 0.02, 0.06, goldMat, -3.68, 2.1, -3.49, null, 14);
    makePlant(-4.2, 2.0175, -3.49, 0.28);

    /* --- back wall: coat hooks, hoodie and backpack --- */
    box(0.55, 0.05, 0.03, shelfOak, -3.6, 1.78, -3.585);
    [-0.18, 0, 0.18].forEach(function(dx){
      cyl(0.008, 0.008, 0.06, hpMetal, -3.6 + dx, 1.78, -3.555, null, 8).rotation.x = Math.PI / 2;
      put(new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), hpMetal), -3.6 + dx, 1.78, -3.525);
    });
    var hoodie = new THREE.Group();
    hoodie.position.set(-3.6, 0, -3.5);
    scene.add(hoodie);
    var hoodMat = mat(0x2f5d62, 0.95);
    box(0.34, 0.5, 0.09, hoodMat, 0, 1.42, 0, hoodie);
    box(0.1, 0.42, 0.08, hoodMat, -0.22, 1.4, 0, hoodie).rotation.z = 0.07;
    box(0.1, 0.42, 0.08, hoodMat, 0.22, 1.4, 0, hoodie).rotation.z = -0.07;
    put(new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), hoodMat), 0, 1.7, -0.02, hoodie).scale.set(1.2, 0.75, 0.8);
    box(0.2, 0.004, 0.012, mat(0x244a4e, 0.95), 0, 1.3, 0.048, hoodie);
    [-0.03, 0.03].forEach(function(x){ cyl(0.004, 0.004, 0.12, mat(0xe7e9ee, 0.9), x, 1.58, 0.05, hoodie, 6); });
    var pack = new THREE.Group();
    pack.position.set(-3.42, 0, -3.35);
    scene.add(pack);
    box(0.3, 0.42, 0.16, mat(0x2a2f3d, 0.9), 0, 0.21, 0, pack);
    box(0.24, 0.16, 0.06, mat(0x3a4256, 0.9), 0, 0.14, 0.1, pack);
    box(0.2, 0.004, 0.004, hpAmber, 0, 0.3, 0.082, pack);
    put(new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.006, 6, 12, Math.PI), hpAmber), 0, 0.42, 0, pack);

    /* --- shoes by the door --- */
    function makeShoe(x, z, rot){
      var g = new THREE.Group();
      g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
      var sole = mat(0xe7e9ee, 0.8), upper = mat(0x3a4a7a, 0.85);
      box(0.1, 0.03, 0.28, sole, 0, 0.015, 0, g);
      box(0.09, 0.06, 0.13, upper, 0, 0.06, 0.06, g);
      put(new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), upper), 0, 0.055, 0.1, g).scale.set(0.9, 0.7, 1.2);
      box(0.085, 0.09, 0.1, upper, 0, 0.09, -0.07, g);
      box(0.05, 0.004, 0.1, sole, 0, 0.115, -0.01, g).rotation.x = 0.45;
      box(0.03, 0.03, 0.01, hpAmber, 0, 0.11, -0.125, g);
    }
    makeShoe(-3.35, -2.85, 0.15);
    makeShoe(-3.18, -2.7, -0.25);

    /* --- door extras: peephole, number plate, mail slot --- */
    function addToDoor(mesh){ mesh.userData.type = 'contact'; contactGroup.add(mesh); return mesh; }
    var peep = addToDoor(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.008, 12), hpMetal));
    peep.rotation.x = Math.PI / 2; peep.position.set(-2.6, 1.98, -3.538);
    var plateTex = makeCanvasTexture(function(ctx, w, h){
      ctx.fillStyle = '#e8b74b'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#2a1d14'; ctx.font = 'bold 44px monospace'; ctx.textAlign = 'center';
      ctx.fillText('42', w / 2, h / 2 + 15);
    }, 128, 64);
    var plate = addToDoor(nocast(new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.07), new THREE.MeshStandardMaterial({ map:plateTex, roughness:0.4 }))));
    plate.position.set(-2.6, 2.1, -3.536);
    var mailPlate = addToDoor(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.006), hpMetal));
    mailPlate.position.set(-2.6, 0.98, -3.538);
    var mailSlot = addToDoor(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.008), hpFoam));
    mailSlot.position.set(-2.6, 0.98, -3.535);

    /* --- left wall: air conditioner and framed art gallery --- */
    box(0.2, 0.3, 1.0, mat(0xd9dee6, 0.5), -4.9, 2.85, 0.4);
    box(0.06, 0.012, 0.92, mat(0xc4cad6, 0.5), -4.79, 2.73, 0.4).rotation.z = -0.4;
    nocast(box(0.004, 0.03, 0.08, ledTeal, -4.798, 2.9, 0.05));
    nocast(box(0.004, 0.006, 0.006, boardLedOn, -4.798, 2.8, 0.75));
    var leftArt1 = makeArt(0.6, 0.45, function(ctx, w, h){   // circuit board
      ctx.fillStyle = '#0f3d2e'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#c9a44a'; ctx.fillStyle = '#c9a44a'; ctx.lineWidth = 3;
      for(var i = 0; i < 14; i++){
        var x = Math.floor(rnd(1, 15)) * 16, y = Math.floor(rnd(1, 15)) * 16;
        ctx.beginPath(); ctx.moveTo(x, y);
        for(var k = 0; k < 4; k++){
          if(k % 2 === 0) x += Math.round(rnd(-4, 4)) * 16; else y += Math.round(rnd(-4, 4)) * 16;
          x = Math.max(16, Math.min(w - 16, x)); y = Math.max(16, Math.min(h - 16, y));
          ctx.lineTo(x, y);
        }
        ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#10131a'; ctx.fillRect(100, 100, 56, 56);
      ctx.fillStyle = '#c9a44a';
      for(var p = 0; p < 6; p++){ ctx.fillRect(96, 106 + p * 8, 4, 4); ctx.fillRect(156, 106 + p * 8, 4, 4); }
    }, -4.975, 2.0, 2.0);
    var leftArt2 = makeArt(0.4, 0.55, function(ctx, w, h){   // city at dusk
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#2a2f5a'); g.addColorStop(1, '#c9784a');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for(var bx = 0; bx < w; ){
        var bw = rnd(20, 40), bh = rnd(60, 170);
        ctx.fillStyle = '#10131a'; ctx.fillRect(bx, h - bh, bw, bh);
        ctx.fillStyle = 'rgba(232,183,75,0.8)';
        for(var wy = h - bh + 8; wy < h - 6; wy += 14){ for(var wx = bx + 5; wx < bx + bw - 6; wx += 9){ if(Math.random() < 0.3) ctx.fillRect(wx, wy, 3, 5); } }
        bx += bw + 2;
      }
    }, -4.975, 1.85, 2.85);
    var leftArt3 = makeArt(0.5, 0.5, function(ctx, w, h){   // constellation
      ctx.fillStyle = '#0a1030'; ctx.fillRect(0, 0, w, h);
      var pts = [[50, 60], [110, 90], [150, 70], [190, 130], [140, 170], [90, 160], [60, 210]];
      ctx.strokeStyle = 'rgba(111,214,196,0.6)'; ctx.lineWidth = 2;
      ctx.beginPath(); pts.forEach(function(p, i){ if(i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke();
      ctx.fillStyle = '#fff8dc';
      pts.forEach(function(p){ ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, Math.PI * 2); ctx.fill(); });
      for(var s = 0; s < 40; s++){ ctx.fillStyle = 'rgba(255,255,255,' + rnd(0.2, 0.7) + ')'; ctx.fillRect(rnd(0, w), rnd(0, h), 1.5, 1.5); }
    }, -4.975, 2.2, 3.55);
    [leftArt1, leftArt2, leftArt3].forEach(function(g){ g.rotation.y = Math.PI / 2; });

    /* --- guitar on a stand --- */
    var guitar = new THREE.Group();
    guitar.position.set(2.7, 0, 2.4);
    guitar.rotation.set(-0.08, -0.6, 0);
    scene.add(guitar);
    var gWood = mat(0xb9793f, 0.35, 0.05), gDark = mat(0x2a1d14, 0.5), gNeck = mat(0x5a3d28, 0.5);
    put(new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), gWood), 0, 0.42, 0, guitar).scale.set(0.17, 0.19, 0.05);
    put(new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), gWood), 0, 0.64, 0, guitar).scale.set(0.13, 0.14, 0.05);
    nocast(put(new THREE.Mesh(new THREE.CircleGeometry(0.04, 20), gDark), 0, 0.5, 0.0475, guitar));
    box(0.09, 0.012, 0.012, gDark, 0, 0.35, 0.048, guitar);
    box(0.045, 0.56, 0.028, gNeck, 0, 1.06, 0, guitar);
    box(0.04, 0.56, 0.006, gDark, 0, 1.06, 0.017, guitar);
    for(var gf = 0; gf < 9; gf++) box(0.04, 0.003, 0.002, hpMetal, 0, 0.82 + gf * 0.055, 0.021, guitar);
    box(0.058, 0.14, 0.02, gDark, 0, 1.41, 0, guitar);
    [-1, 1].forEach(function(s){
      for(var pg = 0; pg < 3; pg++) cyl(0.006, 0.006, 0.02, hpMetal, s * 0.036, 1.36 + pg * 0.04, 0, guitar, 8).rotation.z = Math.PI / 2;
    });
    for(var gs = 0; gs < 6; gs++){
      var sx = -0.0125 + gs * 0.005;
      bar([sx, 0.35, 0.055], [sx * 0.9, 1.34, 0.024], 0.0007, mat(0xd8dbe2, 0.4), guitar);
    }
    box(0.26, 0.03, 0.09, hpCushion, 0, 0.2, 0, guitar);
    bar([0, 0.2, -0.03], [0, 0.34, -0.03], 0.011, metalDark, guitar);
    bar([0, 0.34, -0.03], [0.17, 0, 0.12], 0.011, metalDark, guitar);
    bar([0, 0.34, -0.03], [-0.17, 0, 0.12], 0.011, metalDark, guitar);
    bar([0, 0.34, -0.03], [0, 0, -0.2], 0.011, metalDark, guitar);

    /* --- robot vacuum on its dock --- */
    box(0.1, 0.1, 0.14, mat(0xd9dee6, 0.5), -4.93, 0.05, 3.4);
    var vac = new THREE.Group();
    vac.position.set(-4.55, 0.035, 3.4);
    scene.add(vac);
    cyl(0.17, 0.17, 0.07, mat(0x1b1f2a, 0.4, 0.3), 0, 0, 0, vac, 32);
    var vacRing = nocast(put(new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.004, 6, 32), ledTeal), 0, 0.036, 0, vac));
    vacRing.rotation.x = Math.PI / 2;
    cyl(0.05, 0.05, 0.03, mat(0x2c344a, 0.4, 0.3), -0.05, 0.05, 0, vac, 16);

    /* --- rug fringe --- */
    var fringeCount = 84;
    var fringe = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.004, 0.008), mat(0x9b8452, 0.95), fringeCount);
    var fm = new THREE.Matrix4(), fe = new THREE.Euler(), fq = new THREE.Quaternion(), fi = 0;
    [-1, 1].forEach(function(side){
      for(var z = 0; z < 42; z++){
        fe.set(0, rnd(-0.12, 0.12), 0); fq.setFromEuler(fe);
        fm.compose(new THREE.Vector3(side * 2.24, 0.011, -1.7 + 0.5 * 0 + z * (3.0 / 41) - 0.0), fq, new THREE.Vector3(1, 1, 1));
        fringe.setMatrixAt(fi++, fm);
      }
    });
    fringe.instanceMatrix.needsUpdate = true;
    fringe.frustumCulled = false;
    nocast(fringe);
    scene.add(fringe);

    /* --- window: sill plant, latch, moon light shafts --- */
    makePlant(2.75, winY - 0.735, -3.5, 0.4);
    box(0.03, 0.012, 0.012, hpMetal, winX + 0.05, winY, -3.545);
    var rayTex = makeCanvasTexture(function(ctx, w, h){
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'destination-in';
      var g2 = ctx.createLinearGradient(0, 0, w, 0);
      g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(0.5, 'rgba(0,0,0,1)'); g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2; ctx.fillRect(0, 0, w, h);
    }, 64, 256);
    var rayDir = new THREE.Vector3(1.6 - 3.2, 0 - 2.15, 0.6 + 3.5);
    var rayLen = rayDir.length();
    var rayGroup = new THREE.Group();
    rayGroup.position.set(3.2, 2.15, -3.5);
    rayGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), rayDir.clone().normalize());
    var rayGeo = new THREE.PlaneGeometry(1.2, rayLen);
    rayGeo.translate(0, -rayLen / 2, 0);
    var rayMat = new THREE.MeshBasicMaterial({ map:rayTex, color:0x9bbcff, transparent:true, opacity:0.16, blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide, fog:false });
    var ray1 = nocast(new THREE.Mesh(rayGeo, rayMat));
    var ray2 = nocast(new THREE.Mesh(rayGeo, rayMat));
    ray2.rotation.y = Math.PI / 2;
    rayGroup.add(ray1); rayGroup.add(ray2);
    scene.add(rayGroup);

    /* --- skills hologram: orbiting cubes and pulse ring --- */
    var orbitCubes = [];
    for(var oc = 0; oc < 3; oc++){
      var cubeLines = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.06, 0.06, 0.06)),
        new THREE.LineBasicMaterial({ color: oc === 1 ? col.accent : col.accent2 }));
      scene.add(cubeLines);
      orbitCubes.push(cubeLines);
    }
    var pulseRing = nocast(new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.003, 6, 32),
      new THREE.MeshBasicMaterial({ color:col.accent2, transparent:true, opacity:0.6, depthWrite:false })));
    pulseRing.rotation.x = Math.PI / 2;
    put(pulseRing, 1.7, 1.035, -0.35);

    function animateMore(t){
      kbBaseMat.emissive.setHSL((t * 0.08) % 1, 0.75, 0.5);
      updateScreen(t);
      updateMeter(t);
      boardLedBlink.emissiveIntensity = Math.sin(t * 6) > 0 ? 1.6 : 0.1;
      bbLeds.forEach(function(m, i){ m.emissiveIntensity = 0.9 + 0.8 * Math.sin(t * (2 + i) + i); });
      orbitCubes.forEach(function(c, i){
        var a = t * 0.6 + i * 2.094;
        c.position.set(1.7 + Math.cos(a) * 0.55, 2.05 + Math.sin(t * 0.9 + i) * 0.1, -0.35 + Math.sin(a) * 0.35);
        c.rotation.x = t * 0.8; c.rotation.y = t * 0.6;
      });
      var pp = (t % 2) / 2;
      pulseRing.scale.setScalar(1 + pp * 2.5);
      pulseRing.material.opacity = 0.6 * (1 - pp);
    }

    /* ---------- shadows ---------- */
    var _sz = new THREE.Vector3();
    scene.traverse(function(o){
      if(!o.isMesh) return;
      var big = true;
      if(o.geometry){
        if(!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        o.geometry.boundingBox.getSize(_sz).multiply(o.scale);
        big = Math.max(_sz.x, _sz.y, _sz.z) > 0.12;
      }
      o.castShadow = !o.userData.noCast && big;
      o.receiveShadow = true;
    });

    var target = new THREE.Vector3(0, 1.1, -0.6);
    var spherical = { radius:5.0, theta:0.55, phi:1.1 };
    var desired = { radius:5.0, theta:0.55, phi:1.1, tx:target.x, ty:target.y, tz:target.z };
    var flying = false;

    function clampTarget(){
      target.x = Math.max(-3.5, Math.min(3.5, target.x));
      target.y = Math.max(0.4,  Math.min(2.8, target.y));
      target.z = Math.max(-3.5, Math.min(2.5, target.z));
    }
    function updateCameraFromSpherical(){
      var sinPhiRadius = Math.sin(spherical.phi) * spherical.radius;
      camera.position.x = target.x + sinPhiRadius * Math.sin(spherical.theta);
      camera.position.y = target.y + Math.cos(spherical.phi) * spherical.radius;
      camera.position.z = target.z + sinPhiRadius * Math.cos(spherical.theta);
      camera.lookAt(target);
    }
    updateCameraFromSpherical();

    var pointer = { down:false, button:0, lastX:0, lastY:0 };
    var touchState = { mode:null, lastDist:0, lastX:0, lastY:0 };

    window.addEventListener('contextmenu', function(e){ e.preventDefault(); });

    var clickStart = {x:0,y:0};
    canvas.addEventListener('pointerdown', function(e){
      pointer.down = true; pointer.button = e.button; pointer.lastX = e.clientX; pointer.lastY = e.clientY;
      clickStart.x = e.clientX; clickStart.y = e.clientY;
      if(e.pointerType !== 'mouse') return;
      canvas.classList.add('dragging');
      flying = false;
    });
    function endPointer(){ pointer.down = false; canvas.classList.remove('dragging'); }
    window.addEventListener('pointerup', endPointer);
    window.addEventListener('pointercancel', endPointer);
    window.addEventListener('pointermove', function(e){
      if(e.pointerType !== 'mouse') return;
      if(pointer.down || e.target !== canvas) hideTip();       // ไม่ raycast ทะลุ UI / ระหว่างลาก
      else handleHover(e.clientX, e.clientY);
      if(!pointer.down) return;
      var dx = e.clientX - pointer.lastX, dy = e.clientY - pointer.lastY;
      pointer.lastX = e.clientX; pointer.lastY = e.clientY;
      if(e.shiftKey && pointer.button === 2){
        var camDir = new THREE.Vector3(); camera.getWorldDirection(camDir);
        var right = new THREE.Vector3().crossVectors(camDir, camera.up).normalize();
        var panX = -dx * 0.003 * spherical.radius * 0.2;
        var panY = -dy * 0.003 * spherical.radius * 0.2;
        target.addScaledVector(right, panX);
        target.y += panY;
        clampTarget();
        desired.tx = target.x; desired.ty = target.y; desired.tz = target.z;
      } else if(!e.shiftKey){
        spherical.theta += dx * 0.006;
        spherical.phi += dy * 0.006;
        spherical.phi = Math.max(0.35, Math.min(1.5, spherical.phi));
        desired.theta = spherical.theta; desired.phi = spherical.phi;
      }
      updateCameraFromSpherical();
    });
    canvas.addEventListener('wheel', function(e){
      e.preventDefault();
      spherical.radius += e.deltaY * 0.003 * spherical.radius * 0.3;
      spherical.radius = Math.max(1.6, Math.min(5.4, spherical.radius));
      desired.radius = spherical.radius;
      updateCameraFromSpherical();
    }, { passive:false });

    function touchDist(t0,t1){ return Math.hypot(t0.clientX-t1.clientX, t0.clientY-t1.clientY); }
    canvas.addEventListener('touchstart', function(e){
      flying = false;
      if(e.touches.length === 1){
        touchState.mode = 'rotate'; touchState.lastX = e.touches[0].clientX; touchState.lastY = e.touches[0].clientY;
      } else if(e.touches.length === 2){
        touchState.mode = 'zoom'; touchState.lastDist = touchDist(e.touches[0], e.touches[1]);
      }
    }, { passive:true });
    canvas.addEventListener('touchmove', function(e){
      if(touchState.mode === 'rotate' && e.touches.length === 1){
        var dx = e.touches[0].clientX - touchState.lastX, dy = e.touches[0].clientY - touchState.lastY;
        touchState.lastX = e.touches[0].clientX; touchState.lastY = e.touches[0].clientY;
        spherical.theta += dx * 0.007;
        spherical.phi += dy * 0.007;
        spherical.phi = Math.max(0.35, Math.min(1.5, spherical.phi));
        desired.theta = spherical.theta; desired.phi = spherical.phi;
        updateCameraFromSpherical();
      } else if(touchState.mode === 'zoom' && e.touches.length === 2){
        var d = touchDist(e.touches[0], e.touches[1]);
        var delta = touchState.lastDist - d;
        touchState.lastDist = d;
        spherical.radius += delta * 0.01 * spherical.radius * 0.3;
        spherical.radius = Math.max(1.6, Math.min(5.4, spherical.radius));
        desired.radius = spherical.radius;
        updateCameraFromSpherical();
      }
    }, { passive:true });
    canvas.addEventListener('touchend', function(e){
      if(e.touches.length === 0) touchState.mode = null;
    });

    var raycaster = new THREE.Raycaster();
    var mouseNDC = new THREE.Vector2();
    var tipEl = document.getElementById('hover-tip');
    var labelMap = { projects:'Projects — คลิกเพื่อดูผลงาน', about:'About — คลิกเพื่อดูข้อมูลผม', skills:'Skills — คลิกเพื่อดูทักษะ', contact:'Contact — คลิกเพื่อดูช่องทางติดต่อ' };
    var hovered = null;
    if(isMobile){
      document.getElementById('hint').textContent = 'ลากเพื่อหมุน · หยิกเพื่อซูม · แตะวัตถุในฉากเพื่อดูรายละเอียด';
    }

    function findType(obj){
      var o = obj;
      while(o){ if(o.userData && o.userData.type) return o.userData.type; o = o.parent; }
      return null;
    }

    function hideTip(){
      hovered = null;
      canvas.classList.remove('hoverable');
      tipEl.classList.remove('show');
    }
    canvas.addEventListener('pointerleave', hideTip);

    function handleHover(clientX, clientY){
      mouseNDC.x = (clientX / window.innerWidth) * 2 - 1;
      mouseNDC.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(mouseNDC, camera);
      var hits = raycaster.intersectObjects(interactive, true);
      if(hits.length){
        var type = findType(hits[0].object);
        hovered = type;
        canvas.classList.add('hoverable');
        tipEl.textContent = labelMap[type] || '';
        tipEl.style.left = Math.max(110, Math.min(window.innerWidth - 110, clientX)) + 'px';
        tipEl.style.top = Math.max(48, clientY) + 'px';
        tipEl.classList.add('show');
      } else {
        hideTip();
      }
    }

    canvas.addEventListener('click', function(e){
      if(Math.abs(e.clientX - clickStart.x) > 6 || Math.abs(e.clientY - clickStart.y) > 6) return;
      handleHover(e.clientX, e.clientY);
      if(hovered){
        renderPanel(hovered);
        setActiveNav(hovered);
        flyTo(hovered);
      }
      if(e.pointerType && e.pointerType !== 'mouse') hideTip();   // ไม่ให้ tooltip ค้างบนทัชสกรีน
    });

    var navPresets = {
      home:     { radius:5.0, theta:0.55, phi:1.1,  t:[0,1.1,-0.6] },
      about:    { radius:2.6, theta:-0.15,phi:1.05, t:[1.25,1.15,-0.5] },
      projects: { radius:2.9, theta:0.85, phi:1.0,  t:[-1.0,1.35,-1.0] },
      skills:   { radius:2.7, theta:0.25, phi:0.95, t:[1.7,2.0,-0.35] },
      contact:  { radius:3.4, theta:1.15, phi:1.05, t:[-2.6,1.6,-3.3] }
    };
    function flyTo(key){
      var p = navPresets[key];
      if(!p) return;
      desired.radius = p.radius; desired.theta = p.theta; desired.phi = p.phi;
      desired.tx = p.t[0]; desired.ty = p.t[1]; desired.tz = p.t[2];
      flying = true;
    }
    function setActiveNav(key){
      document.querySelectorAll('#nav button').forEach(function(b){
        b.classList.toggle('active', b.dataset.target === key);
      });
    }
    document.querySelectorAll('#nav button').forEach(function(btn){
      btn.addEventListener('click', function(){
        var key = btn.dataset.target;
        setActiveNav(key);
        flyTo(key);
        if(key !== 'home') renderPanel(key);
        else closePanel(true);
      });
    });

    window.addEventListener('resize', function(){
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(getPR());
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    var progFill = document.getElementById('progFill');
    var progPct = document.getElementById('progPct');
    var enterBtn = document.getElementById('enterBtn');
    var pct = 0;
    var loadTimer = setInterval(function(){
      pct += Math.random()*18 + 8;
      if(pct >= 100){ pct = 100; clearInterval(loadTimer); enterBtn.disabled = false; enterBtn.classList.add('ready'); enterBtn.focus({ preventScroll:true }); }
      progFill.style.width = pct + '%';
      progPct.textContent = Math.floor(pct) + '%';
    }, 140);

    enterBtn.addEventListener('click', function(){
      document.getElementById('gate').classList.add('hidden');
      ['brand','hint'].forEach(function(id){ document.getElementById(id).classList.add('show'); });
      document.getElementById('nav').classList.add('show');
      setTimeout(function(){ document.getElementById('hint').classList.add('fade'); }, 6000);
    });

    var clock = new THREE.Clock();
    function animate(){
      requestAnimationFrame(animate);
      var dt = Math.min(clock.getDelta(), 0.1);
      var t = clock.elapsedTime;

      backWall.visible  = camera.position.z > -3.7;
      leftWall.visible  = camera.position.x > -5.1;
      rightWall.visible = camera.position.x < 6.5;
      frontWall.visible = camera.position.z < 6.0;

      if(flying){
        var k = 1 - Math.exp(-5 * dt);        // เท่ากับ ~0.08/เฟรมที่ 60fps แต่ไม่ขึ้นกับรีเฟรชเรตจอ
        spherical.radius += (desired.radius - spherical.radius) * k;
        spherical.theta  += (desired.theta  - spherical.theta ) * k;
        spherical.phi    += (desired.phi    - spherical.phi   ) * k;
        target.x += (desired.tx - target.x) * k;
        target.y += (desired.ty - target.y) * k;
        target.z += (desired.tz - target.z) * k;
        updateCameraFromSpherical();
        if(Math.abs(desired.radius - spherical.radius) < 0.01 &&
           Math.abs(desired.theta  - spherical.theta ) < 0.01 &&
           Math.abs(desired.phi    - spherical.phi   ) < 0.01 &&
           Math.abs(desired.tx - target.x) < 0.01 &&
           Math.abs(desired.ty - target.y) < 0.01 &&
           Math.abs(desired.tz - target.z) < 0.01){
          flying = false;
        }
      }

      if(!reduceMotion){
        var pulse = 1 + Math.sin(t*2.4)*0.18;
        Object.keys(hotspots).forEach(function(k){ hotspots[k].scale.set(0.16*pulse,0.16*pulse,0.16*pulse); });
        codeSprites.forEach(function(sp){
          sp.position.y += sp.userData.speed * dt;
          if(sp.position.y > 3.3) sp.position.y = 0.3;
        });
        screenGlow.intensity = 1.2 + Math.sin(t*3)*0.15;
        animateExtras(t, dt);
      }

      updateClock();
      renderer.render(scene, camera);
    }
    animate();
  })();