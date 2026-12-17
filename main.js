
class Player {
    constructor(selector){
        this.player = document.querySelector(selector);
        this.video = this.player.querySelector('.player__video');
        this.panel = this.player.querySelector('.player__panel');

        this.playVideo();
    }

    playVideo(){
        this.video.addEventListener('click', this.toggleVideo.bind(this));
        this.player.querySelector('.player__circle').addEventListener('click', this.toggleVideo.bind(this));
        this.player.querySelector('.play').addEventListener('click', this.toggleVideo.bind(this));
        this.video.addEventListener('dblclick', this.toggleFullscreen.bind(this))
        this.player.querySelector('.fullscreen').addEventListener('click', this.toggleFullscreen.bind(this));
        this.player.querySelector('.mute').addEventListener('click', this.toggleVolume.bind(this));
        this.player.querySelector('.volume__slider').addEventListener('input', this.setVolume.bind(this));
        this.video.addEventListener('loadedmetadata', this.setVideoTime.bind(this));
        this.video.addEventListener('timeupdate', this.timeUpdate.bind(this));
        this.player.addEventListener('mousemove', this.showPanel.bind(this));
        document.addEventListener('click', this.handleClick.bind(this));

    }

    toggleVideo(){
        this.playing = !this.playing;
        const playIcon = this.player.querySelector('.play .fas');
        const playCircle = this.player.querySelector('.player__circle');
        playIcon.classList.toggle('fa-play', !this.playing);
        playIcon.classList.toggle('fa-pause',  this.playing);

        if(this.playing){
            this.video.play();
            playCircle.style.display = 'none';
        } 
        else {
            this.video.pause();
            playCircle.style.display = 'block';
        }
    }

    toggleFullscreen(){
        const full = document.fullscreenElement;
        const fullIcon = this.player.querySelector('.fullscreen .fas');

        fullIcon.classList.toggle('fa-expand', full);
        fullIcon.classList.toggle('fa-compress', !full);

        if(!full){
            this.player.requestFullscreen();
        }else {
            document.exitFullscreen();
        }

    }

    toggleVolume(){
        this.sounding = !this.sounding;
        const volumeIcon = this.player.querySelector('.mute .fas');
        const volumeSlider = this.player.querySelector('.volume__slider');
        volumeIcon.classList.toggle('fa-volume-up', !this.sounding);
        volumeIcon.classList.toggle('fa-volume-mute',  this.sounding);

        if(this.sounding){
            this.video.muted = true;
            volumeSlider.setAttribute('data-volume', volumeSlider.value);
            volumeSlider.value = 0;
        } 
        else {
            this.video.muted = false;
            volumeSlider.value = volumeSlider.getAttribute('data-volume');
        }

    }

    setVolume() {
        const volumeSlider = this.player.querySelector('.volume__slider');
        const volumeIcon = this.player.querySelector('.mute .fas');
    
        this.video.volume = volumeSlider.value / 100;
    
        if (volumeSlider.value == 0) {
            this.video.muted = true;
            volumeIcon.classList.remove('fa-volume-up');
            volumeIcon.classList.add('fa-volume-mute');
            this.sounding = true;
        } else {
            this.video.muted = false;
            volumeIcon.classList.remove('fa-volume-mute');
            volumeIcon.classList.add('fa-volume-up');
            this.sounding = false;
        }
    }

    setVideoTime(){
        const duration = Math.floor(this.video.duration);
        this.player.querySelector('.player__video-duration').innerHTML = `${Math.floor(duration / 60)} : ${Math.floor(duration % 60)}`;
    }


    timeUpdate(){
        const duration = Math.floor(this.video.duration);
        const current = Math.floor(this.video.currentTime);
        let seconds; 

        if(current % 60 < 10){
            seconds = `0${current % 60}`;
        } else {
            seconds = `${current % 60}`;
        }

        this.player.querySelector('.player__video-current').innerHTML = `${Math.floor(current / 60)} : ${seconds}`;
        this.player.querySelector('.player__panel-current').style.width = `${current / duration * 100}%`
    }

    showPanel(){
        this.panel.style.display = 'flex';
 
        clearTimeout(this.hideTimeout);
 
        this.hideTimeout = setTimeout(() => {
            this.panel.style.display = 'none';
        }, 2000);
    }

    handleClick(e){
        const clickedVideo = e.target === this.video;
        const clickedOutside = !e.target.closest('.player');
    
        if(clickedVideo || clickedOutside){
            clearTimeout(this.hideTimeout);
            this.panel.style.display = 'none';
        } else {
            this.showPanel();
        }
    }


}

let player = new Player('.player')