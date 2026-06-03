const spriteSets = {
  run: {
    frames: Array.from({ length: 8 }, (_, index) => `assets/sprites/blob_run/frame_${String(index).padStart(2, "0")}.png`),
    label: "Run"
  },
  sleep: {
    frames: Array.from({ length: 6 }, (_, index) => `assets/sprites/blob_sleep/frame_${String(index).padStart(2, "0")}.png`),
    label: "Sleep"
  },
  hatch: {
    frames: Array.from({ length: 10 }, (_, index) => `assets/sprites/egg_hatch/frame_${String(index).padStart(2, "0")}.png`),
    label: "Hatch"
  }
};

const heroPet = document.querySelector("#heroPet");
const demoPet = document.querySelector("#demoPet");
const stateButtons = document.querySelectorAll(".state-button");
const friendTabs = document.querySelectorAll(".friend-tab");
const friendPanels = document.querySelectorAll(".friend-panel");

let heroIndex = 0;
let demoIndex = 0;
let demoState = "run";

function renderSprite(image, frameList, index) {
  image.src = frameList[index % frameList.length];
}

setInterval(() => {
  heroIndex += 1;
  renderSprite(heroPet, spriteSets.run.frames, heroIndex);
}, 180);

setInterval(() => {
  demoIndex += 1;
  renderSprite(demoPet, spriteSets[demoState].frames, demoIndex);
}, 190);

stateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    demoState = button.dataset.state;
    demoIndex = 0;
    stateButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderSprite(demoPet, spriteSets[demoState].frames, demoIndex);
  });
});

friendTabs.forEach((button) => {
  button.addEventListener("click", () => {
    const nextPanel = button.dataset.panel;
    friendTabs.forEach((item) => item.classList.toggle("active", item === button));
    friendPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === nextPanel);
    });
  });
});
