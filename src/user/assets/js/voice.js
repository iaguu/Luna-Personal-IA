
const speakText = (text, iso) => {
    var utter = new SpeechSynthesisUtterance(text);
    voices = synth.getVoices();

    if (iso == "pt") {
        for (let i = 0; i < voices.length; i++) {
            if(voices[i].name == "Google português do Brasil"){
                utter.voice = voices[i];
                break;
            }
        }
    }
    if (iso == "fr") {
        for (let i = 0; i < voices.length; i++) {
            if(voices[i].name == "Google français"){
                utter.voice = voices[i];
                break;
            }
        }
    }
    if (iso == "de") {
        for (let i = 0; i < voices.length; i++) {
            if(voices[i].name == "Google Deutsch"){
                utter.voice = voices[i];
                break;
            }
        }
    }

    if (iso == "es") {
        for (let i = 0; i < voices.length; i++) {
            if(voices[i].name == "Google español"){
                utter.voice = voices[i];
                break;
            }
        }
    }

    if (iso == "zh") {
        for (let i = 0; i < voices.length; i++) {
            if(voices[i].name == "Google 國語（臺灣）"){
                utter.voice = voices[i];
                break;
            }
        }
    }
    

    synth.speak(utter);

    utter.onstart = function() {
        $('#luna-loader').fadeIn(300)
    };
    
    utter.onend = function() {
        $('#luna-loader').fadeOut(500)
    };
}

