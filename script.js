const music=new Audio('/audio/audio.1.mpeg');
  // music.play();
let masterPlay=document.getElementById('masterPlay');
let wave=document.getElementById('wave');
masterPlay.addEventListener('click',()=>{
    if(music.paused||music.currentTime <=0){
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
});


//let index=0;
//let poster_master_play=document.getElementById('poster_master_play');
//Array.from(document.getElementsByClassName('playListPlay')).forEach((e)=>{
//    e.addEventListener('click',(el)=>{
//        index=el.target.id;
//        console.log(index);
//        music.src=`audio/${index}.mpeg`;
//        poster_master_play.src=`photo/${index}.jpg`;
//        music.play();
//    });
//});
let song1=document.getElementById('song1');
song1.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.5.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.5.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
});
let song2=document.getElementById('song2');
song2.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.7.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.7.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
});
let song3=document.getElementById('song3');
song3.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.8.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.8.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
});
let song4=document.getElementById('song4');
song4.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.2.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.2.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
});
let song5=document.getElementById('song5');
song5.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.1.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.1.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
});
let song6=document.getElementById('song6');
song6.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.4.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.4.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
});
let song7=document.getElementById('song7');
song7.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.3.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.3.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
});
let song8=document.getElementById('song8');
song8.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.6.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.6.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
});

//playlist songs
let songs1=document.getElementById('songs1');
songs1.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.5.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.5.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
})
let songs2=document.getElementById('songs2');
songs2.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.7.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.7.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
})
let songs3=document.getElementById('songs3');
songs3.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.8.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.8.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
})
let songs4=document.getElementById('songs4');
songs4.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.2.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.2.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
})
let songs5=document.getElementById('songs5');
songs5.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.1.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.1.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
})
let songs6=document.getElementById('songs6');
songs6.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.4.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.4.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
})
let songs7=document.getElementById('songs7');
songs7.addEventListener('click',()=>{
       if(music.paused||music.currentTime <=0){
        music.src=`audio/audio.6.mpeg`;
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-fill');
        masterPlay.classList.add('bi-pause-fill');
    }else{
        music.src=`audio/audio.6.mpeg`;
       music.pause();
       wave.classList.remove('active1');
       masterPlay.classList.add('bi-play-fill');
        masterPlay.classList.remove('bi-pause-fill');
    }
});

let currentStart=document.getElementById('currentStart');
let currentEnd=document.getElementById('currentEnd');
let seek=document.getElementById('seek');
let bar2=document.getElementById('bar2');
let dot=document.getElementsByClassName('dot')[0];

music.addEventListener('timeupdate',()=>{
    let music_curr=music.currentTime;
    let music_dur=music.duration;
   
    let min1=Math.floor(music_dur/60);
    let sec1=Math.floor(music_dur%60);
     //console.log(min1);
     if(sec1<10){
        sec1=`0${sec1}`;
     }
     currentEnd.innerHTML=`${min1}:${sec1}`;

     let min2=Math.floor(music_curr/60);
     let sec2=Math.floor(music_curr%60);
     if(sec2<10){
        sec2=`0${sec2}`;
     }
    currentStart.innerHTML=`${min2}:${sec2}`;

    let progressBar=parseInt((music_curr/music_dur)*100);
    seek.value=progressBar;
    let seekBar=seek.value;
    bar2.style.width=`${seekBar}%`;
    dot.style.left=`${seekBar}%`;
});
seek.addEventListener('change',()=>{
    music.currentTime=seek.value*music.duration/100;
});
let vol_icon=document.getElementById('vol_icon');
let vol=document.getElementById('vol');
let vol_bar=document.getElementById('vol_bar');
let vol_dot=document.getElementById('vol_dot');

vol.addEventListener('change',()=>{
    if(vol.value==0){
        vol_icon.classList.remove('bi-volume-up-fill');
        vol_icon.classList.remove('bi-volume-down-fill');
         vol_icon.classList.add('bi-volume-off-fill');
    }
    if(vol.value >0){
         vol_icon.classList.remove('bi-volume-up-fill');
         vol_icon.classList.add('bi-volume-down-fill');
         vol_icon.classList.remove('bi-volume-off-fill');      
    }
    if(vol.value >50){
         vol_icon.classList.add('bi-volume-up-fill'); 
         vol_icon.classList.remove('bi-volume-down-fill'); 
         vol_icon.classList.remove('bi-volume-off-fill'); 
    }
    let vol_a=vol.value;
    vol_bar.style.width=`${vol_a}%`;
    vol_dot.style.left=`${vol_a}%`;
    music.volume=vol_a/100;
});

let back=document.getElementById('back');
let next=document.getElementById('next');
back.addEventListener







let pop_song_left=document.getElementById('pop_song_left');
let pop_song_right=document.getElementById('pop_song_right');
let pop_song=document.getElementsByClassName('pop_song')[0];


//const songs=[{
//        id:'1',
//        songName:`On My Ways<br><div class="subtitle">Alan Walker</div>`,
//        poster:"/photo/alan.jpg",            
//     },
//     {
//            id:'2',
//        songName:`Ramjhol<br><div class="subtitle">masoom sharma</div>`,
//        poster:"/photo/ph1.jpg"   ,  
//    },
//    {
//            id:'3',
//        songName:`yaari<br><div class="subtitle">masoom sharma</div>`, 
//        poster:"/photo/ph2.jpg" ,    
//    },
//     {
//            id:'4',
//        songName:`Birad ladgi<br><div class="subtitle">masoom sharma</div>`, 
//        poster:"/photo/ph3.jpg" ,    
//     },
//    {
//            id:'5',
//        songName:`Ayi vrindavan dham<br><div class="subtitle">gaurav goswami</div>`, 
//        poster:"/photo/ph.4.jpg" ,   
//    },
//    {
//            id:'6',
//        songName:`sayiraa<br><div class="subtitle">Alan Walker</div>`, 
//        poster:"/photo/ph.5.jpg" ,   
//    },
//    {
//            id:'7',
//        songName:`pal beats<br><div class="subtitle">Alan Walker</div>`, 
//        poster:"/photo/Pal beats.png"     
//    }
//];
//
//Array.from(document.getElementsByClassName('songItem')).forEach((e,i)=>{
//    e.getElementsByTagName('img')[0].src=songs[i].poster;
//      e.getElementsByTagName('h5')[0].innerHTML=songs[i].songName;
//});























