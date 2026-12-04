const saludos = {
  es: {
    manana: { coreano: "안녕하세요! (annyeonghaseyo!)", texto: "Buenos días" },
    tarde: { coreano: "안녕하세요! (annyeonghaseyo!)", texto: "Buenas tardes" },
    noche: { coreano: "안녕하세요! (annyeonghaseyo!)", texto: "Buenas noches" }
  },
  en: {
    manana: { coreano: "안녕하세요! (annyeonghaseyo!)", texto: "Good morning" },
    tarde: { coreano: "안녕하세요! (annyeonghaseyo!)", texto: "Good afternoon" },
    noche: { coreano: "안녕하세요! (annyeonghaseyo!)", texto: "Good evening" }
  }
};

const elementoCoreano = document.getElementById("saludo-coreano");
const elementoTexto = document.getElementById("saludo-texto");

function obtenerMomentoDelDia(hora) {
  if (hora >= 5 && hora < 12) {
    return "manana";
  }
  if (hora >= 12 && hora < 19) {
    return "tarde";
  }
  return "noche";
}

if (elementoCoreano && elementoTexto) {
  const idioma = document.documentElement.lang === "en" ? "en" : "es";
  const momento = obtenerMomentoDelDia(new Date().getHours());
  const saludo = saludos[idioma][momento];

  elementoCoreano.textContent = saludo.coreano;
  elementoTexto.textContent = saludo.texto;
}