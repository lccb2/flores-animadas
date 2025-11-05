document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  //Flores 
  for (let i = 0; i < 3; i++) {
    const flower = document.createElement("div");
    flower.classList.add("flower", `flower--${i + 1}`);

    // Caule
    const line = document.createElement("div");
    line.classList.add("flower__line");

    // Folhas no caule
    for (let j = 1; j <= 6; j++) {
      const leaf = document.createElement("div");
      leaf.classList.add("flower__line__leaf", `flower__line__leaf--${j}`);
      line.appendChild(leaf);
    }

    flower.appendChild(line);

    // Petalas
    const leafs = document.createElement("div");
    leafs.classList.add("flower__leafs", `flower__leafs--${i + 1}`);
    for (let k = 1; k <= 4; k++) {
      const leaf = document.createElement("div");
      leaf.classList.add("flower__leaf", `flower__leaf--${k}`);
      leafs.appendChild(leaf);
    }

    // Circulo 
    const circle = document.createElement("div");
    circle.classList.add("flower__white-circle");
    leafs.appendChild(circle);

    flower.appendChild(leafs);

    // Luzinhas decorativas
    for (let l = 1; l <= 8; l++) {
      const light = document.createElement("div");
      light.classList.add("flower__light", `flower__light--${l}`);
      flower.appendChild(light);
    }

    body.appendChild(flower);
  }

  // Fundo noturno
  const night = document.createElement("div");
  night.classList.add("night");
  body.appendChild(night);

  // Faz a flor brotar do chão
  window.addEventListener("load", () => {
    document.body.classList.remove("not-loaded");
    document.body.classList.add("loaded");
  });

  console.log("🌼 Flores geradas com sucesso!");
});
