const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

const geometry = new THREE.BufferGeometry();
const count = 50000;
const positions = new Float32Array(count * 3);

for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 100;
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const vertexShader = `
  uniform float uTime;

  // Ripple function
  float ripple(float dist, float t) {
    float speed = 20.0;
    float wave = sin(dist * 0.2 - t * speed);
    return wave;
  }

  void main() {
    vec3 pos = position;
    
    // Ripple effect from the center
    float centerDist = length(pos.xy);
    float time = mod(uTime, 2.0);
    float pulse = ripple(centerDist, time) * 0.2;
    
    // Make the ripple fade out
    pulse *= smoothstep(0.0, 0.5, time) * (1.0 - smoothstep(0.5, 1.0, time));

    pos.z += pulse * 5.0;

    vec4 modelViewPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * modelViewPosition;
    gl_PointSize = 2.0 + pulse * 20.0;
  }
`;

const fragmentShader = `
  void main() {
    // Clipping square to circle
    if (length(gl_PointCoord - vec2(0.5)) > 0.5) {
        discard;
    }

    gl_FragColor = vec4(0.0, 0.8, 0.0, 0.5);
  }
`;

const material = new THREE.ShaderMaterial({
    uniforms: {
        uTime: { value: 0.0 },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthTest: false,
});

const points = new THREE.Points(geometry, material);
scene.add(points);

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    material.uniforms.uTime.value = clock.getElapsedTime();
    renderer.render(scene, camera);
}

animate();

