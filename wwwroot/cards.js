//PLAN -> find the empty grids for words later, then we will 
// need to make cards for each word in the list, make sure it calls the css code,
//  so like "deisgn" the card? and then we need to flip the card.... 
// and also make sure the card on the other side works

//get the box grids
const grid = document.getElementById('vocab-grid');

//make cards for list
words.forEach(word => {

    const card = document.createElement('div');
    card.classList.add('card');

    //i need to check if the english is too long!! cuz i write alot lol
    const letterCount = word.english.length;
    const charCount = word.chinese.length;
    const letterCountp = word.pinyin.length;

    //sentence pages (the s- ones) have their own size rules in styles.css,
    //they use the --len number so the text shrinks to fit instead of the small/smaller classes
    const isSentence = grid.classList.contains('sentence-grid');

    const longTextClass = (!isSentence && letterCount >8) ? 'long-text' : '';
    const longTextClassC = isSentence ? '' : (charCount >4 ? 'long-charC' : (charCount > 3 ? 'long-char' : ''));
    const longTextClassP = (!isSentence && letterCountp >7) ? 'long-textp' : '';

    //designs the front and back with the information
    card.innerHTML = `
        <button class="speaker" aria-label="play sound">🔊</button>
        <div class="card-inner">
            <div class="card-front">
                <p class="chinese ${longTextClassC}" style="--len: ${charCount}">${word.chinese}</p>
            </div>
            <div class="card-back">
                <p class="pinyin ${longTextClassP}" style="--len: ${letterCountp}">${word.pinyin}</p>
                <p class="english ${longTextClass}" style="--len: ${letterCount}">${word.english}</p>
            </div>
        </div>
    `;

    card.addEventListener('click', () =>
    {
        card.classList.toggle('flipped');
    });

    //so this is going to make the sounds read aloud
    const speaker = card.querySelector('.speaker');
    speaker.addEventListener('click', (event) => {
        event.stopPropagation(); //making sure it dosnt flip the card over when u click the speaker hopfully
        playWord(word);
    })

    grid.appendChild(card);

});

//so eventaully i will have uploaded audio files for each thing unless this works RLY good then ill forget adding files
//gets manridne voice loading from browser to remeber
let chineseVoice = null;

function findChineseVoice() {
    const voices = speechSynthesis.getVoices();
    chineseVoice = voices.find(v => v.name.includes('晓晓') || v.name.includes('Xiaoxiao')) //name of voice on latop
                || voices.find(v => v.lang.startsWith('zh-CN'))
                || null; 

}

findChineseVoice(); //tries it
speechSynthesis.addEventListener('voiceschanged', findChineseVoice); //tries again once loaded

function playWord(word){
    console.log('speaker clicked:', word.chinese, 'sound file:', word.sound); //im toubelshooting use the edge consol dev tools rn since its not working atm
    
    if(word.sound){
        const audio = new Audio('audio/vocab/${word.sound}.mp3');
        audio.play();
    } else {
        const speech = new SpeechSynthesisUtterance(word.chinese.replaceAll('_', '')); //cant let is read all the __ i have
        speech.lang = 'zh-CN'; //manrdine speaker
        speech.rate = 0.5; //i want it a quite  slower so beginers can understand

        if (chineseVoice == null) {
            findChineseVoice(); //trying again is got loaded late
        }
        if (chineseVoice){
            speech.voice = chineseVoice;
        }
        console.log('using voice:', chineseVoice ? chineseVoice.name : 'none found');

        speech.onstart = () => console.log('started speaking');
        speech.onerror = (e) => console.log('speech error:', e.error);

        //stops sounds if smth is playing
        speechSynthesis.cancel(); //cleans it basicly
        setTimeout(() => speechSynthesis.speak(speech), 100); //wait small moment and then do
    }
}