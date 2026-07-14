function handleCommand(command) {

    
    let response = false;
    
    let running = true;
    
    let iso = "pt";
    
    // Sessão de Interação Social
    
    for (const question in interactions) {
        if (command.includes(mask(question))) {
            response = interactions[question];
            running = false;
            break;
        }
    }
    
    // Sessão de Comandos Simples
    
    for (const question in simpleCommands) {
        if (command.includes(mask(question))) {
            response = simpleCommands[question];
            running = false;
            break;
        }
    }
    
    
    // Sessão de Comandos Avançados
    
    for (const question in advancedCommands.mathOperations) {
    
        if (command.includes(mask(question))) {
    
            let operator = advancedCommands.mathOperations[question]
            response = calcular(mask(command), operator);
            running = false;
            break;
        }
    }

    // Sessão de Comandos Assíncronos
    
    async function translator() {
        for (const question in advancedCommands.languageTraduction) {
            if (command.includes(mask(question))) {
                
                const lastParaIndex = command.lastIndexOf('para');
                const textoParaTraduzir = command.substring(7, lastParaIndex).trim(); // Texto a ser traduzido
                const idiomaDestino = command.substring(lastParaIndex + 5).trim(); // Idioma de destino
                
    
                const idiomasISO = {
                    'alemão': 'de',
                    'francês': 'fr',
                    'espanhol': 'es',
                    'chinês': 'zh',
                };
    
                iso = idiomasISO[idiomaDestino.toLowerCase()] || 'pt';
    
                const response = await traduzir(textoParaTraduzir, idiomaDestino);
    
                return response
    
                break;
            }
        }
    }
    
    
    async function fetchWeather() {
        for (const question in advancedCommands.weatherInfos) {
            if (command.includes(mask(question))) {
                try {
                    const response = await getWeather();
                    return response;
                } catch (error) {
                    console.error('Erro ao obter o clima:', error);
                    return false;
                }
            }
        }
        return false;
    }
    
    // Retorno do comando

    (async () => {
    
        if(running === false){
            speakText(response, iso);
        }else{
            response = await fetchWeather() || await translator() || false;
        }
    
        if (response === false) {
            // const audioPlayer = document.getElementById('audioPlayer');
            // audioPlayer.volume = 0.75;
            // audioPlayer.play();
        }
        
    })();
    
    }