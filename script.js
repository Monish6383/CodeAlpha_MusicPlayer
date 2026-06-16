const audio=document.getElementById("audio");
const cover=document.getElementById("cover");
const progress=document.getElementById("progress");
const volume=document.getElementById("volume");
const title=document.getElementById("title");

const songs=[
"songs/Diet Mountain Dew.mpeg",
"songs/Summertime Sadness.mpeg",
"songs/Young and beautiful.mpeg"
];

const names=[
"Diet Mountain Dew",
"Summertime Sadness",
"Young and beautiful"
];

let index=0;

function loadSong(i){
    audio.src = songs[i];
    title.innerText = names[i];

    audio.load();

    audio.onerror = function(){
        alert("Song file not found: " + songs[i]);
    };
}

function playPause(){

if(audio.paused){
audio.play();
cover.classList.add("playing");
}
else{
audio.pause();
cover.classList.remove("playing");
}

}

function nextSong(){
index=(index+1)%songs.length;
loadSong(index);
audio.play();
cover.classList.add("playing");
}

function prevSong(){
index=(index-1+songs.length)%songs.length;
loadSong(index);
audio.play();
cover.classList.add("playing");
}

audio.addEventListener("timeupdate",()=>{

progress.value=
(audio.currentTime/audio.duration)*100;

});

progress.addEventListener("input",()=>{

audio.currentTime=
(progress.value/100)*audio.duration;

});

volume.addEventListener("input",()=>{
audio.volume=volume.value;
});

audio.addEventListener("ended",()=>{
nextSong();
});

loadSong(index);