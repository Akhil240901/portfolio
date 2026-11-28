/**
 * ARCHITECTURAL 3D ENVIRONMENT - THREE.JS
 * Custom interactive 3D digital workspace & engineering core for Akhil Bisen's portfolio.
 * 
 * Features:
 * - Geometric architectural core representing MERN & distributed systems
 * - Concentric orbital rings, floating microservice nodes, and dynamic data pulse vectors
 * - Mouse parallax with smooth lerp damping
 * - Interactive raycasting and hover depth
 * - Scroll-linked camera rotation and depth choreography
 * - Performance guard: IntersectionObserver pauses rendering when out of viewport
 * - Fallback: Elegant procedural 2D canvas node network if WebGL or CDN is unavailable
 * - prefers-reduced-motion compliance
 */

(function () {
  'use strict';

  const container = document.getElementById('hero-canvas-container');
  if (!container) return;

  // Check prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Verify WebGL availability
  function hasWebGL() {
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  // Fallback to high-performance procedural 2D canvas if Three.js or WebGL fails
  if (!window.THREE || !hasWebGL()) {
    init2DFallback(container);
    return;
  }

  initThreeScene(container);

  /* -------------------------------------------------------------
   * THREE.JS 3D SCENE IMPLEMENTATION
   * ------------------------------------------------------------- */
  function initThreeScene(container) {
    const THREE = window.THREE;

    // Scene & Camera setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090a0d, 0.035);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.2, 11);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Groups
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const coreGroup = new THREE.Group();
    masterGroup.add(coreGroup);

    const ringGroup = new THREE.Group();
    masterGroup.add(ringGroup);

    const nodesGroup = new THREE.Group();
    masterGroup.add(nodesGroup);

    const networkLinesGroup = new THREE.Group();
    masterGroup.add(networkLinesGroup);

    /* -------------------------------------------------------------
     * 1. LIGHTING
     * ------------------------------------------------------------- */
    const ambientLight = new THREE.AmbientLight(0x0d131a, 2.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xe2e8f0, 2.2);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const cyanPointLight = new THREE.PointLight(0x00e5ff, 3.5, 18);
    cyanPointLight.position.set(0, 0, 0);
    scene.add(cyanPointLight);

    const blueRimLight = new THREE.PointLight(0x2563eb, 2.0, 22);
    blueRimLight.position.set(-6, -4, -4);
    scene.add(blueRimLight);

    /* -------------------------------------------------------------
     * 2. CENTRAL ENGINEERING CORE (Lattice Polyhedron)
     * ------------------------------------------------------------- */
    // Inner solid core
    const innerGeom = new THREE.IcosahedronGeometry(1.2, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      roughness: 0.25,
      metalness: 0.9,
      reflectivity: 0.9,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
      wireframe: false
    });
    const innerCore = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerCore);

    // Inner wireframe glow lattice
    const wireGeom = new THREE.IcosahedronGeometry(1.35, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.45
    });
    const wireCore = new THREE.Mesh(wireGeom, wireMat);
    coreGroup.add(wireCore);

    // Energy core sphere (pulsing center)
    const energyGeom = new THREE.SphereGeometry(0.55, 16, 16);
    const energyMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.85
    });
    const energyCore = new THREE.Mesh(energyGeom, energyMat);
    coreGroup.add(energyCore);

    /* -------------------------------------------------------------
     * 3. CONCENTRIC GIMBAL & ARCHITECTURAL ORBIT RINGS
     * ------------------------------------------------------------- */
    // Ring 1: Inner segmented event ring
    const ring1Geom = new THREE.TorusGeometry(2.2, 0.02, 16, 100);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x8a99ad,
      metalness: 0.85,
      roughness: 0.3
    });
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    ringGroup.add(ring1);

    // Ring 2: Middle data bus ring
    const ring2Geom = new THREE.TorusGeometry(3.1, 0.025, 16, 120);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.9,
      roughness: 0.2
    });
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    ringGroup.add(ring2);

    // Ring 3: Outer structural tick-coordinate ring (Dashed circle)
    const ring3Geom = new THREE.RingGeometry(3.9, 3.96, 64);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0x475569,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4,
      wireframe: true
    });
    const ring3 = new THREE.Mesh(ring3Geom, ring3Mat);
    ring3.rotation.x = Math.PI / 2.2;
    ringGroup.add(ring3);

    /* -------------------------------------------------------------
     * 4. SATELLITE MICROSERVICE NODES & CONNECTIONS
     * ------------------------------------------------------------- */
    const nodeCount = 7;
    const nodeMeshes = [];
    const nodeCoords = [
      { x: 2.5, y: 1.5, z: 1.2, name: 'REST / API' },
      { x: -2.7, y: 1.2, z: -1.0, name: 'WebSocket Realtime' },
      { x: 1.8, y: -2.0, z: 1.8, name: 'MongoDB / Mongoose' },
      { x: -2.2, y: -1.6, z: -1.5, name: 'JWT & RBAC' },
      { x: 0.2, y: 2.8, z: -1.8, name: 'Redux Toolkit' },
      { x: -0.8, y: -2.6, z: 2.0, name: 'CI/CD & Docker' },
      { x: 3.2, y: -0.4, z: -1.2, name: 'Payment Integrations' }
    ];

    const nodeBoxGeom = new THREE.BoxGeometry(0.35, 0.35, 0.35);
    const nodeEdgesGeom = new THREE.EdgesGeometry(nodeBoxGeom);

    nodeCoords.forEach((coord, i) => {
      const nodeSubGroup = new THREE.Group();
      nodeSubGroup.position.set(coord.x, coord.y, coord.z);

      // Solid inner cube
      const nodeMat = new THREE.MeshPhysicalMaterial({
        color: 0x111827,
        metalness: 0.9,
        roughness: 0.1,
        clearcoat: 0.8
      });
      const nodeMesh = new THREE.Mesh(nodeBoxGeom, nodeMat);
      nodeSubGroup.add(nodeMesh);

      // Crisp luminous edges
      const edgeMat = new THREE.LineBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.85
      });
      const wireEdges = new THREE.LineSegments(nodeEdgesGeom, edgeMat);
      nodeSubGroup.add(wireEdges);

      // Hover metadata
      nodeMesh.userData = {
        name: coord.name,
        index: i,
        baseScale: 1.0,
        subGroup: nodeSubGroup,
        edgeMat: edgeMat
      };
      nodeMeshes.push(nodeMesh);

      nodesGroup.add(nodeSubGroup);

      // Connecting data line back to center
      const lineGeom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(coord.x, coord.y, coord.z)
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x1e293b,
        transparent: true,
        opacity: 0.4
      });
      const line = new THREE.Line(lineGeom, lineMat);
      line.userData = { originalColor: 0x1e293b, coord: coord };
      networkLinesGroup.add(line);
    });

    /* -------------------------------------------------------------
     * 5. PARTICLES / TELEMETRY DUST
     * ------------------------------------------------------------- */
    const particleCount = 200;
    const particleGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let p = 0; p < particleCount * 3; p += 3) {
      particlePositions[p] = (Math.random() - 0.5) * 20;
      particlePositions[p + 1] = (Math.random() - 0.5) * 16;
      particlePositions[p + 2] = (Math.random() - 0.5) * 16;
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.045,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending
    });
    const particleField = new THREE.Points(particleGeom, particleMat);
    masterGroup.add(particleField);

    /* -------------------------------------------------------------
     * 6. BACKGROUND ARCHITECTURAL GRID PLANE
     * ------------------------------------------------------------- */
    const gridHelper = new THREE.GridHelper(30, 30, 0x1e293b, 0x0f172a);
    gridHelper.position.y = -4.5;
    masterGroup.add(gridHelper);

    /* -------------------------------------------------------------
     * 7. MOUSE PARALLAX & RAYCASTING
     * ------------------------------------------------------------- */
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const raycaster = new THREE.Raycaster();
    const mouseRay = new THREE.Vector2(-999, -999);
    let hoveredNode = null;

    // HUD Telemetry overlay elements
    const hudNodeLabel = document.getElementById('hud-node-label');
    const hudCoordsLabel = document.getElementById('hud-coords-label');

    function onMouseMove(e) {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      mouse.targetX = (clientX / rect.width) * 2 - 1;
      mouse.targetY = -(clientY / rect.height) * 2 + 1;

      mouseRay.x = (clientX / rect.width) * 2 - 1;
      mouseRay.y = -(clientY / rect.height) * 2 + 1;
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    /* -------------------------------------------------------------
     * 8. SCROLL CHOREOGRAPHY
     * ------------------------------------------------------------- */
    let scrollY = 0;
    let targetScrollY = 0;

    function onScroll() {
      targetScrollY = window.scrollY || window.pageYOffset;
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    /* -------------------------------------------------------------
     * 9. PERFORMANCE & INTERSECTION OBSERVER
     * ------------------------------------------------------------- */
    let isVisible = true;
    let animationFrameId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible && !animationFrameId) {
            clock.start();
            tick();
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    /* -------------------------------------------------------------
     * 10. RESIZE HANDLER
     * ------------------------------------------------------------- */
    function onResize() {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }
    window.addEventListener('resize', onResize);

    /* -------------------------------------------------------------
     * 11. ANIMATION TICK LOOP
     * ------------------------------------------------------------- */
    const clock = new THREE.Clock();
    let pulseFactor = 0;

    function tick() {
      if (!isVisible) {
        animationFrameId = null;
        return;
      }

      animationFrameId = requestAnimationFrame(tick);

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Smooth scroll lerp
      scrollY += (targetScrollY - scrollY) * 0.08;

      if (!prefersReducedMotion) {
        // Continuous rotations
        coreGroup.rotation.y += 0.007;
        coreGroup.rotation.x += 0.003;

        ring1.rotation.z += 0.008;
        ring2.rotation.x -= 0.005;
        ring3.rotation.z += 0.002;

        // Node satellites orbit and float
        nodesGroup.children.forEach((subGroup, idx) => {
          const wobble = Math.sin(elapsedTime * 1.5 + idx) * 0.003;
          subGroup.position.y += wobble;
          subGroup.rotation.y += 0.01;
          subGroup.rotation.x += 0.006;
        });

        // Pulsing energy core
        pulseFactor = Math.sin(elapsedTime * 3) * 0.15 + 1.0;
        energyCore.scale.set(pulseFactor, pulseFactor, pulseFactor);

        // Particle field subtle drift
        particleField.rotation.y = elapsedTime * 0.02;
      }

      // Parallax camera influence
      const parallaxX = mouse.x * 0.8;
      const parallaxY = mouse.y * 0.5;

      // Scroll-based camera transition: tilts down and pushes slightly back
      const scrollProgress = Math.min(scrollY / (window.innerHeight || 800), 2.5);
      const scrollOffsetY = scrollProgress * 1.8;
      const scrollOffsetZ = scrollProgress * 2.2;
      const scrollRotation = scrollProgress * 0.45;

      camera.position.x = parallaxX;
      camera.position.y = 1.2 - scrollOffsetY + parallaxY;
      camera.position.z = 11 + scrollOffsetZ;
      camera.lookAt(0, -scrollOffsetY * 0.5, 0);

      masterGroup.rotation.y = scrollRotation + parallaxX * 0.2;

      // Raycasting for interactive hover
      raycaster.setFromCamera(mouseRay, camera);
      const intersects = raycaster.intersectObjects(nodeMeshes);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hoveredNode !== hit) {
          // Reset previous
          if (hoveredNode) {
            hoveredNode.userData.subGroup.scale.set(1, 1, 1);
            hoveredNode.userData.edgeMat.color.setHex(0x00e5ff);
          }
          hoveredNode = hit;
          hoveredNode.userData.subGroup.scale.set(1.4, 1.4, 1.4);
          hoveredNode.userData.edgeMat.color.setHex(0xffffff);

          if (hudNodeLabel) {
            hudNodeLabel.textContent = `NODE // ${hoveredNode.userData.name.toUpperCase()}`;
          }
          if (hudCoordsLabel) {
            hudCoordsLabel.textContent = `STATUS: ACTIVE [LATENCY: ${(12 + Math.random() * 8).toFixed(1)}ms]`;
          }
        }
      } else {
        if (hoveredNode) {
          hoveredNode.userData.subGroup.scale.set(1, 1, 1);
          hoveredNode.userData.edgeMat.color.setHex(0x00e5ff);
          hoveredNode = null;
          if (hudNodeLabel) {
            hudNodeLabel.textContent = 'SYSTEM // ARCHITECTURE ENGINE';
          }
          if (hudCoordsLabel) {
            hudCoordsLabel.textContent = 'STATUS: RUNNING // PRODUCTION';
          }
        }
      }

      renderer.render(scene, camera);
    }

    tick();

    // Expose cleanup
    window.__cleanupHero3D = function () {
      observer.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      renderer.dispose();
    };
  }

  /* -------------------------------------------------------------
   * PROCEDURAL 2D CANVAS FALLBACK (Offline / No-WebGL)
   * ------------------------------------------------------------- */
  function init2DFallback(container) {
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-fallback-canvas';
    container.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    });

    const nodes = [
      { x: 0.5, y: 0.45, r: 16, label: 'CORE // ARCH' },
      { x: 0.28, y: 0.32, r: 8, label: 'REST API' },
      { x: 0.72, y: 0.34, r: 8, label: 'WEBSOCKET' },
      { x: 0.32, y: 0.68, r: 8, label: 'MONGO' },
      { x: 0.68, y: 0.65, r: 8, label: 'REACT 19' },
      { x: 0.5, y: 0.78, r: 7, label: 'DOCKER' },
      { x: 0.5, y: 0.18, r: 7, label: 'PAYMENTS' }
    ];

    let t = 0;
    function render2D() {
      t += 0.02;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.48;

      // Draw faint coordinate grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const step = 40;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw orbital rings
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.15)';
      ctx.beginPath();
      ctx.arc(cx, cy, 140 + Math.sin(t) * 4, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.beginPath();
      ctx.arc(cx, cy, 80, 0, Math.PI * 2);
      ctx.stroke();

      // Draw links
      nodes.forEach((n, idx) => {
        if (idx === 0) return;
        const nx = width * n.x + Math.sin(t + idx) * 8;
        const ny = height * n.y + Math.cos(t + idx) * 8;

        ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.stroke();

        // Node dot
        ctx.fillStyle = '#090a0d';
        ctx.beginPath();
        ctx.arc(nx, ny, n.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(nx, ny, n.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '10px monospace';
        ctx.fillText(n.label, nx + 12, ny + 4);
      });

      // Core center
      ctx.fillStyle = '#00e5ff';
      ctx.beginPath();
      ctx.arc(cx, cy, 12 + Math.sin(t * 2) * 2, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(render2D);
    }
    render2D();
  }
})();
