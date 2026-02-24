function aleatorio() {
    const obj = document.createElement("div");

    obj.style.width = "300px";
    obj.style.height = "300px";
    obj.style.backgroundColor = "blue";
    obj.style.position = "absolute";

    let x = Math.random() * (window.innerWidth - 5);
    let y = Math.random() * (window.innerHeight - 5);

    obj.style.left = x + "px";
    obj.style.top = y + "px";

    document.body.appendChild(obj);

    setTimeout(() => {
        obj.remove();
    }, 5000);
}

function geracaoaleatoria(initialCount = 5, interval = 2000) {
    for (let i = 0; i < initialCount; i++) {
        aleatorio();
    }
    setInterval(aleatorio, interval);
}
geracaoaleatoria();