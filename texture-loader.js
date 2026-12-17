(() => {
  'use strict';

  const assets = {
    'assets/ground-granite-v20.png': 'assets/ground-granite-v20.1024-q94.webp',
    'assets/rescue-terrain-v2.png': 'assets/rescue-terrain-v2.1024-q94.webp',
    'assets/rescue-girl-v2.png': 'assets/rescue-girl-v2.1024.webp'
  };
  const images = new Map();
  let offlineTextures;

  function loadImage(path, url) {
    return new Promise(resolve => {
      const image = new Image();
      image.fetchPriority = 'low';
      image.onload = () => {
        images.set(path, image);
        resolve();
      };
      image.onerror = resolve;
      image.src = url;
    });
  }

  // The embedded textures keep the downloaded site usable from file URLs.
  function loadOfflineTextures() {
    return new Promise(resolve => {
      const script = document.createElement('script');
      script.src = 'pixel-textures.js';
      script.onload = () => {
        offlineTextures = window.DeglaTextures;
        window.DeglaTextures = textures;
        resolve();
      };
      script.onerror = resolve;
      document.head.appendChild(script);
    });
  }

  const textures = {
    ready: location.protocol === 'file:'
      ? loadOfflineTextures()
      : Promise.all(Object.entries(assets).map(([path, url]) => loadImage(path, url))),
    get(path) {
      if (offlineTextures) return offlineTextures.get(path);

      const image = images.get(path);
      const texture = image
        ? new THREE.Texture(image)
        : new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
      texture.flipY = true;
      texture.magFilter = THREE.LinearFilter;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.generateMipmaps = true;
      texture.needsUpdate = true;
      return texture;
    }
  };
  window.DeglaTextures = textures;
})();
