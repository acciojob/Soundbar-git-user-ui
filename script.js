
const sounds = ["sound1", "sound2", "sound3", "sound4"]; 

const buttonsDiv = document.getElementById("buttons");

// Create a button for each sound
sounds.forEach(sound => {
    const btn = document.createElement("button");
    btn.classList.add("btn");
    btn.innerText = sound;

    const audio = new Audio(`sounds/${sound}.mp3`);

    btn.addEventListener("click", () => {
        stopAllSounds();
        audio.play();
    });

    buttonsDiv.appendChild(btn);
});

// Add STOP button
const stopBtn = document.createElement("button");
stopBtn.classList.add("stop");
stopBtn.innerText = "STOP";

stopBtn.addEventListener("click", () => {
    stopAllSounds();
});

buttonsDiv.appendChild(stopBtn);

// Stop all audio playing
function stopAllSounds() {
    document.querySelectorAll("audio").forEach(aud => {
        aud.pause();
        aud.currentTime = 0;
    });
}
