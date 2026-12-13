document.addEventListener("DOMContentLoaded", function () {
  const slideshowImg = document.getElementById("slideshow");

  if (slideshowImg) {
    let i = 0;

    const imgArray = [
      "images/hermes.avif",
      "images/jaeger_lecoultre.jpg",
      "images/cartier.avif",
    ];

    window.ndrroImg = function () {
      slideshowImg.src = imgArray[i];

      if (i < imgArray.length - 1) {
        i++;
      } else {
        i = 0;
      }
    };

    setInterval(ndrroImg, 6000);
  }

  const btnShfaqLista = document.querySelectorAll(".btn-shfaq-fjalekalimin");

  btnShfaqLista.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const inputFjalekalimi = this.parentElement.querySelector(
        "input[type='password'], input[type='text']",
      );

      if (inputFjalekalimi) {
        if (inputFjalekalimi.type === "password") {
          inputFjalekalimi.type = "text";
          this.textContent = "Fshih";
        } else {
          inputFjalekalimi.type = "password";
          this.textContent = "Shfaq";
        }
      }
    });
  });
});
