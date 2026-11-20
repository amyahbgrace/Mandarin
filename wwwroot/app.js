/*//first version!! 

//sereching for html parts with name tile! and retuns lists of matches
const tiles = document.querySelectorAll('.tile');

//my foreach loop, to go thre all the tiles found
tiles.forEach(tile => {
    tile.addEventListener('click', () => { //added the sound part, when a click happenes on the tile

        const letter = tile.getAttribute('data-sound'); // reads what sound is going to be made so it knows to look for the letter

        const audioPath =`audio/${letter}.m4a`; //path to follow and go find the audio file

        const audio = new Audio(audioPath); //staores the file i wanna play as the audio
        audio.play(); //plays the audio!! yippie
    });
}); 
*/


//sereching for html parts with name tile! and retuns lists of matches
const tiles = document.querySelectorAll('.tile');

//my foreach loop, to go thre all the tiles found
tiles.forEach(tile => {

    //reads what sound is going to be there so it looks for it
    const letter = tile.getAttribute('data-sound');

    //where to find the audio/sound files on comp 
    const audioPath = `audio/${letter}.mp3`;
    //names audio and makes it so different sounds can play in a way
    const audio = new Audio(audioPath);

    //now this should make if faster form when u click the button to the sound playing
    audio.preload = 'auto'; //so this makes the sounds get ready to happen when clicked

    //so pointerdown is when u like press the mouse down, and clikc waits for when you also elt go i eblive
    tile.addEventListener('pointerdown', () => {

        audio.currentTime = 0; //so it can play again if clicked

        audio.play(); //plays finally yayay
    })


}); 

//there is still a delay i dont like :( idk how to fix that yet tho