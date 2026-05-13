let container=document.querySelector('.container');
const career=["Youtuber","Web designer","Instructor","Freelancer"];
let careerIndex=0;
let CharacterIndex=0;
updateCareer();
function updateCareer() {
    container.innerHTML = `<h1>I am a ${career[careerIndex].slice(0, CharacterIndex)}</h1>`;
    CharacterIndex++;
    if (CharacterIndex === career[careerIndex].length) {
        careerIndex++;
        CharacterIndex = 0;
    }
    if (careerIndex === career.length) {
        careerIndex = 0;
    }
    setTimeout(updateCareer, 1000);
}

;