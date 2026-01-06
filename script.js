    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
    const geometry = new THREE.SphereGeometry(2,40, 40);
    //This is how we add light
    const light= new THREE.DirectionalLight("white",2);
    light.position.set(2, 2, 2);
    scene.add(light)
    /*const light2 = new THREE.DirectionalLight("red",3);
    light2.position.set(-2, -2, -2);
    scene.add(light2)*/  
    let textureLoader = new THREE.TextureLoader() /* You have to load it only on time you don't need to write this again and again to load this image*/
    let tex = textureLoader.load("./images.jpg");
    const material = new THREE.MeshPhysicalMaterial({ map : tex}); 
    tex.colorSpace = THREE.SRGBColorSpace;

    /*material.metalness = 1;
    material.roughness = 0.1;*/

    // in mesh material speailly for standrad mesh material and physical mesh material these will be visible when you add ligths in the scene otherwise you won't be able to see those material.
    //The difference betweeen the mesh physical material and standard material is physical material is almost made up of standard material means what all properties standard material has those properties are there in physical material and standard material has more properties compared to physical material.
    // When you want to make a glass material go with physical mesh its more good compared to stnadard material.
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);           
    camera.position.z = 8;
    const canvas = document.querySelector("canvas");
    const renderer = new THREE.WebGLRenderer({ canvas: canvas });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.render(scene, camera);
    let clock = new THREE.Clock();
    function animate(){
        window.requestAnimationFrame(animate);
        cube.rotation.y = clock.getElapsedTime()*4;
        renderer.render(scene,camera);
    }

