function hello() {
  const keys = Object.keys(saudacoes);
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  const randomGreeting = saudacoes[randomKey];
  speakText(randomGreeting, 'pt');
}

function agradecimento() {
  const keys = Object.keys(agradecimentosComuns);
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  const randomGreeting = agradecimentosComuns[randomKey];
  speakText(randomGreeting, 'pt');
}

function cortesia() {
  const keys = Object.keys(respostasAgradecimento);
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  const randomGreeting = respostasAgradecimento[randomKey];
  speakText(randomGreeting, 'pt');
}
function getHoraAtual() {
    const now = new Date();
    const hora = now.getHours();
    const minutos = now.getMinutes();

    return `${hora} horas e ${minutos} minutos.`;
}
function getDataFormatada() {
    const meses = [
        'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
        'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
    ];

    const now = new Date();
    const dia = now.getDate();
    const mes = meses[now.getMonth()];
    const ano = now.getFullYear();

    return `${dia} de ${mes} de ${ano}`;
}

async function fetchWordsAPI(word, searchType) {
  const baseURL = 'https://www.wordsapi.com/mashape/words';
  const API_KEY = '8cfdb189e7229a9beb9907bee758bab0aeb0280933f89eb8'; // Substitua pelo seu próprio token de API

  let url = '';

  word = await traduzir(word, "Inglês");

  if (searchType === 'definição') {
      url = `${baseURL}/${word}/definitions`;
  } else if (searchType === 'sinonimos') {
      url = `${baseURL}/${word}/synonyms`;
  } else if (searchType === 'antonimos') {
      url = `${baseURL}/${word}/antonyms`;
  } else if (searchType === 'exemplos') {
      url = `${baseURL}/${word}/examples`;
  } else if (searchType === 'rimas') {
      url = `${baseURL}/${word}/rhymes`;
  } else {
      throw new Error('Tipo de pesquisa inválido');
  }

  url += `?when=2023-09-18T18:49:05.379Z&encrypted=${API_KEY}`;

  try {
      const response = await fetch(url);
      if (!response.ok) {
          throw new Error('Erro ao buscar dados');
      }

      const data = await response.json();
      console.log(data);

      return data;
  } catch (error) {
      console.error('Ocorreu um erro:', error.message);
      throw error;
  }
}

async function getWeather() {
  try {
    const response = await fetch('http://api.weatherapi.com/v1/forecast.json?key=32f05e4aab4f4aa7826101736240801&q=SAO PAULO&days=1&aqi=no&alerts=yes');
    const data = await response.json();

    const condition = await traduzir(data.current.condition.text, "Português");
    const temp = Math.floor(data.current.temp_c) + "ºC";
    const minTemp = Math.floor(data.forecast.forecastday[0].day.mintemp_c) + "ºC";
    const maxTemp = Math.floor(data.forecast.forecastday[0].day.maxtemp_c) + "ºC";

    const climate = { condition, temp, minTemp, maxTemp };

    return `A temperatura atual é ${climate.temp}, a mínima e a máxima de hoje é de ${minTemp} e ${maxTemp}`

  } catch (error) {
    console.error('Ocorreu um erro:', error);
    return "Não foi possível obter os dados meteorológicos, tente novamente mais tarde."
  }
}

async function traduzir(texto, idiomaDestino) {
  
  idiomaDestino = mask(idiomaDestino);

  for (const question in languages) {

    if (idiomaDestino.includes(mask(question))) {
        idiomaDestino = languages[question]
      break;
    }
}

    const apiKey = 'AIzaSyDknOL15hdGsG5ljoUcW7VSa83xF0oy8zo';
    const textoCodificado = encodeURIComponent(texto);
    const url = `https://translation.googleapis.com/language/translate/v2?key=${apiKey}&q=${textoCodificado}&target=${idiomaDestino}`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        const traducao = data.data.translations[0].translatedText;

        return traducao;

    } catch (error) {
        console.error('Erro ao traduzir texto:', error);
        return 'Erro na tradução.';
    }
}

function calcular(frase, operator) {

    const numbers = frase.replace(/[^0-9\s]/g, '');
    const numer = numbers.split(' ').filter(Boolean);

    if (numer.length !== 2) {
      return "Formato da expressão incorreto";
    }

    const num1 = parseFloat(numer[0]);
    const num2 = parseFloat(numer[1]);

    let resultado;

    switch (operator) {
      case '+':
        resultado = num1 + num2;
        break;
      case '-':
        resultado = num1 - num2;
        break;
      case '*':
        resultado = num1 * num2;
        break;
      case '/':
        resultado = num1 / num2;
        break;
      default:

        return "Operação inválida.";
    }

      resultado = "O resultado é: " + resultado

      return resultado;
  }