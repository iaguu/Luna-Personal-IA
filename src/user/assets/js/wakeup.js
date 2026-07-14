const checkWakeWord = (transcript) => {

    const wakeWords = [
        'luna',
        'lona',
        "luma",
        'yuna',
        'bruna',
        'lula',
        'lu',
        'lun',
        'una',
        'uma'
    ];


    for (const word of wakeWords) {
        if (transcript.includes(mask(word))) {
            handleCommand(mask(transcript));
            break;
        }       
    }

}
