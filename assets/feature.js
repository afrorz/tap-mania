// 特集: 小さい写真を押すと、その機種の大きい写真と説明が入れ替わる(1ページに何機種もあるので、機種ごとに分ける)
document.querySelectorAll(".ft-photo").forEach((f) => {
  const big = f.querySelector(".ft-ph img"), alt = f.querySelector(".ft-alt"), all = f.querySelectorAll(".a3-thumbs button");
  all.forEach((b) => b.addEventListener("click", () => {
    const im = b.querySelector("img");
    big.src = im.src; big.alt = im.alt; alt.textContent = im.alt;
    all.forEach((x) => x.removeAttribute("aria-current"));
    b.setAttribute("aria-current", "true");
  }));
});
