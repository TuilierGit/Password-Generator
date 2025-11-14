const dataLowercase = "azertyuiopqsdfghjklmwxcvbn";
const dataUpercase = dataLowercase.toUpperCase();
const dataNumber = "0123456789";
const dataSymbols = "$^*ù!:;,&é\"'(-è_çà)=}]@[{#~&%";
const dataAmbigus = ":;,ùé\"'è_çà~ioOILl0";

const rangeValue = document.getElementById("password-length");
const passwordOutput = document.getElementById("password-output");

const generatePassword = () => {
  let newPassword = "";
  let data = [];
  if (lowercase.checked) {
    data.push(...dataLowercase);
  }
  if (upercase.checked) {
    data.push(...dataUpercase);
  }
  if (number.checked) {
    data.push(...dataNumber);
  }
  if (symbols.checked) {
    data.push(...dataSymbols);
  }

  if (ambigus.checked) {
    data = data.filter((element) => !dataAmbigus.includes(element));
  }

  if (data.length === 0) {
    alert("Veuillez sélectionner des critères");
    return;
  }

  for (i = 0; i < rangeValue.value; i++) {
    newPassword += data[Math.floor(Math.random() * data.length)];
  }
  passwordOutput.value = newPassword;
};

generateButton.addEventListener("click", generatePassword);

copier.addEventListener("click", () => {
  passwordOutput.select();
  navigator.clipboard.writeText(passwordOutput.value);
  window.getSelection().removeAllRanges(); // enlève la selection

  isCopied.style.visibility = "visible";
  setTimeout(() => {
    isCopied.style.visibility = "hidden";
  }, 1500);
});
