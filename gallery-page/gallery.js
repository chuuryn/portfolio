const screen = document.querySelector("#screen");
const knobButton = document.querySelector("#knob-button");
const descriptionCard = document.querySelector("#desc");
const descriptionTitle = document.querySelector("#desc h3");
const descriptionText = document.querySelector("#desc p");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function animateDescriptionText(element, animation) {
  if (prefersReducedMotion.matches) {
    element.classList.remove("description-fade-in", "description-fade-out");
    return;
  }

  element.classList.remove("description-fade-in", "description-fade-out");
  void element.offsetWidth;
  element.classList.add(animation);
  if (animation === "description-fade-in") {
    element.addEventListener(
      "animationend",
      () => element.classList.remove(animation),
      { once: true }
    );
  }
}

function updateDescriptionText(element, text) {
  element.classList.remove("description-fade-out");
  void element.offsetWidth;
  element.textContent = text;
  animateDescriptionText(element, "description-fade-in");
}

const arrowStyles = document.createElement("style");
arrowStyles.textContent = `
  .gallery-page .nav-arrow:active {
    background-color: #61606c;
  }
`;
document.head.appendChild(arrowStyles);

const programs = [
  {
    src: "../images/surrender.gif",
    title: "Surrender - Interactive Web Poem",
    description:
      "Surrender is an interactive web experience that opens a private window into the subconscious of someone consumed by a forbidden devotion to a figure of the cloth.",
    href: descriptionCard.href,
  },
  {
    src: "../images/cicada.gif",
    title: "Cicada-45 - Fictional Event Website",
    description: "CICADA-45 is a  fictional rock music festival by the band, set within an oppressive underground city, serving as a creative protest to challenge a rigid system that demands compliance.",
    href: "https://www.figma.com/proto/yz07Nn7fNXVRe8P0KoVPpC/Main-Project?node-id=2357-2620&p=f&m=draw&scaling=scale-down&content-scaling=fixed&page-id=348%3A157&starting-point-node-id=2357%3A2620&t=6wIiZ5792MistGKp-1",
  },
  {
    src: "../images/carved.gif",
    title: "Carved In Tendon - Digital Image",
    description: "This project aims to shed light on the depths of gothic subculture through designing a digital image, challenging prevalent stereotypes, while not undermining the values and purpose.",
    href: "https://rmiteduau-my.sharepoint.com/:b:/g/personal/hellmut_monz_rmit_edu_vn/IQDTjGPbdNXVQ5wU3sCIXgNhAQH1majxPuBtL1P8Q5z7bEU?e=j2xHoX",
  },
];

let currentProgram = 0;
let turns = 0;
let isChangingProgram = false;
const mobileLayout = window.matchMedia("(max-width: 768px)");

function changeProgram(direction, turnKnob) {
  if (isChangingProgram) {
    return;
  }

  isChangingProgram = true;
  if (turnKnob) {
    knobButton.disabled = true;
    turns += 120;
    knobButton.style.setProperty("--turn", `${turns}deg`);
  }

  currentProgram = (currentProgram + direction + programs.length) % programs.length;
  const program = programs[currentProgram];
  animateDescriptionText(descriptionTitle, "description-fade-out");
  animateDescriptionText(descriptionText, "description-fade-out");
  screen.src = "../images/buf.gif";

  window.setTimeout(() => {
    screen.src = program.src;
    updateDescriptionText(descriptionTitle, program.title);
    updateDescriptionText(descriptionText, program.description);
    descriptionCard.href = program.href;
    if (turnKnob) {
      knobButton.disabled = false;
    }
    isChangingProgram = false;
  }, 500);
}

knobButton.addEventListener("click", () => {
  if (!mobileLayout.matches) {
    changeProgram(1, true);
  }
});

document.querySelectorAll('.nav-arrow').forEach(function (btn) {
  btn.addEventListener('click', function () {
    if (mobileLayout.matches) {
      changeProgram(btn.id === "prev" ? -1 : 1, false);
    }
  });
});
