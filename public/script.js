window.addEventListener("DOMContentLoaded", async () => {
  const page = document.body.dataset.page;

  const res = await fetch(`/hits/${page}`);
  const count = await res.text();
  document.getElementById("count").textContent = count;

  if (page !== "page2") return;

  const gif = "https://media.giphy.com/media/Vuw9m5wXviFIQ/giphy.gif";
  const spray = document.getElementById("spray");
  const N = 28;

  const imgs = [];
  for (let i = 0; i < N; i++) {
    const img = document.createElement("img");
    img.src = gif;
    img.className = "rickGif";
    spray.appendChild(img);
    imgs.push(img);
  }

  const randomize = () => {
    imgs.forEach((img) => {
      img.style.left = Math.random() * 100 + "vw";
      img.style.top = Math.random() * 100 + "vh";
      img.style.transform =
        `translate(-50%,-50%) rotate(${Math.random() * 360}deg) scale(${0.6 + Math.random() * 1.2})`;
    });
  };

  randomize();
  setInterval(randomize, 900);
});
