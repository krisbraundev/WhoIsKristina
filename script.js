// 1. Find the pieces of the page we want to control
const hello = document.getElementById("hello");
const glow = document.getElementById("glow");
const answer = document.getElementById("answer");
const words = document.querySelectorAll(".ask button");

// 2. Tap a word: show its answer and change the colour of the glow
function choose(word) {
  for (const other of words) other.setAttribute("aria-pressed", other === word);
  answer.textContent = word.dataset.answer;
  glow.style.backgroundColor = word.dataset.colour;

  // replay the little slide-in
  answer.classList.remove("new");
  void answer.offsetWidth;
  answer.classList.add("new");
}

for (const word of words) {
  word.addEventListener("click", () => choose(word));
}

// 3. Move the glow to wherever the pointer is
function moveGlow(x, y) {
  glow.style.transform = `translate(${x}px, ${y}px)`;
}

hello.addEventListener("pointermove", (event) => {
  const box = hello.getBoundingClientRect();
  moveGlow(event.clientX - box.left, event.clientY - box.top);
});

// 4. How things look when the page first opens
moveGlow(hello.clientWidth * 0.8, hello.clientHeight * 0.35);
choose(words[0]);
