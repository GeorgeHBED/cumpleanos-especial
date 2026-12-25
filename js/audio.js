(function () {
    class AmbientMusicController {
        constructor() {
            this.audioEl = new Audio('audio/favorito.mp3');
            this.audioEl.loop = true;
            this.audioEl.volume = 0.45;
            this.audioEl.preload = 'auto';
            this.isPlaying = false;

            this.audioEl.addEventListener('play', () => {
                this.isPlaying = true;
            });

            this.audioEl.addEventListener('pause', () => {
                this.isPlaying = false;
            });

            this.audioEl.addEventListener('ended', () => {
                this.isPlaying = false;
            });
        }

        async play() {
            try {
                await this.audioEl.play();
                this.isPlaying = true;
                return true;
            } catch (error) {
                console.error('No se pudo reproducir la música:', error);
                this.isPlaying = false;
                return false;
            }
        }

        pause() {
            this.audioEl.pause();
            this.isPlaying = false;
            return false;
        }

        async toggle() {
            if (this.isPlaying) {
                return this.pause();
            }

            return await this.play();
        }
    }

    window.AmbientMusicController = AmbientMusicController;
})();
