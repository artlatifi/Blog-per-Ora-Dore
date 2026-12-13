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

  const emailValid = (email) => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailRegex.test(email.toLowerCase());
  };

  const btnSubmitReg = document.getElementById("btnSubmit");
  if (btnSubmitReg) {
    const validateRegister = (ngjarja) => {
      ngjarja.preventDefault();

      const emri = document.getElementById("emri-reg");
      const mbiemri = document.getElementById("mbiemri-reg");
      const email = document.getElementById("email-reg");
      const fjalekalimi = document.getElementById("fjalekalimi-reg");
      const kushtet = document.getElementById("kushtet");

      if (emri && emri.value.trim() === "") {
        alert("Ju lutem shtoni emrin.");
        emri.focus();
        return false;
      }

      if (mbiemri && mbiemri.value.trim() === "") {
        alert("Ju lutem shtoni mbiemrin.");
        mbiemri.focus();
        return false;
      }

      if (email && email.value.trim() === "") {
        alert("Ju lutem shtoni email-in.");
        email.focus();
        return false;
      }

      if (email && !emailValid(email.value.trim())) {
        alert("Ju lutem te shtoni nje email valid.");
        email.focus();
        return false;
      }

      if (fjalekalimi && fjalekalimi.value.trim() === "") {
        alert("Ju lutem shtoni fjalekalimin.");
        fjalekalimi.focus();
        return false;
      }

      if (fjalekalimi && fjalekalimi.value.trim().length < 6) {
        alert("Fjalekalimi duhet te kete te pakten 6 karaktere.");
        fjalekalimi.focus();
        return false;
      }

      if (kushtet && !kushtet.checked) {
        alert("Ju lutem pranoni rregullat dhe kushtet e perdorimit.");
        kushtet.focus();
        return false;
      }

      alert("Regjistrimi ne blogun Orador u krye me sukses!");
      return true;
    };

    btnSubmitReg.addEventListener("click", validateRegister);
  }

  const formaLogin = document.getElementById("formaLogin");

  if (formaLogin) {
    formaLogin.addEventListener("submit", function (ngjarja) {
      const emailLogin = document.getElementById("email-login");
      const passLogin = document.getElementById("fjalekalimi-login");

      if (emailLogin && emailLogin.value.trim() === "") {
        alert("Ju lutem shkruani email-in per tu kycur!");
        emailLogin.focus();
        ngjarja.preventDefault();
        return false;
      }

      if (passLogin && passLogin.value.trim() === "") {
        alert("Ju lutem shkruani fjalekalimin!");
        passLogin.focus();
        ngjarja.preventDefault();
        return false;
      }
    });
  }
});
