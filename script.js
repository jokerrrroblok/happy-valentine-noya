onload = () => {
  const music = document.getElementById("bgMusic");

  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);

    // play music
    music.play().catch(() => {
      console.log("Autoplay diblokir browser, perlu klik user.");
    });

  }, 1000);
};
