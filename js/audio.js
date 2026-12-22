/**
 * Audio ambiental opcional — siempre iniciado por el usuario.
 * Si `config.musicUrl` está vacío, genera una melodía suave de piano/celesta
 * mediante Web Audio API para funcionar incluso sin conexión ni archivos externos.
 */
(function () {
  class AmbientMusicController {
    constructor(musicUrl) {
      this.musicUrl = (musicUrl || '').trim();
      this.isPlaying = false;
      this.audioEl = null;
      this.ctx = null;
      this.masterGain = null;
      this.loopTimer = null;
      this.stepIndex = 0;
    }

    initHtmlAudio() {
      if (this.audioEl) return;
      this.audioEl = new Audio(this.musicUrl);
      this.audioEl.loop = true;
      this.audioEl.volume = 0.45;
      this.audioEl.preload = 'none';
    }

    initWebAudio() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      // Filtro suave para un timbre cálido y aterciopelado
      const warmth = this.ctx.createBiquadFilter();
      warmth.type = 'lowpass';
      warmth.frequency.setValueAtTime(1650, this.ctx.currentTime);

      this.masterGain.connect(warmth);
      warmth.connect(this.ctx.destination);
    }

    playNote(freq, startTime, duration, volume) {
      if (!this.ctx || !this.masterGain) return;

      const oscMain = this.ctx.createOscillator();
      const oscHarm = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      oscMain.type = 'sine';
      oscMain.frequency.setValueAtTime(freq, startTime);

      oscHarm.type = 'triangle';
      oscHarm.frequency.setValueAtTime(freq * 2, startTime);

      const harmGain = this.ctx.createGain();
      harmGain.gain.setValueAtTime(0.11, startTime);

      noteGain.gain.setValueAtTime(0.0001, startTime);
      noteGain.gain.linearRampToValueAtTime(volume, startTime + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      oscMain.connect(noteGain);
      oscHarm.connect(harmGain);
      harmGain.connect(noteGain);
      noteGain.connect(this.masterGain);

      oscMain.start(startTime);
      oscHarm.start(startTime);
      oscMain.stop(startTime + duration + 0.1);
      oscHarm.stop(startTime + duration + 0.1);
    }

    scheduleSequence() {
      if (!this.isPlaying || !this.ctx) return;

      // Progresión serena y romántica en Fa mayor: Fmaj7 -> Dm9 -> Bbmaj7 -> C6(add9)
      const chords = [
        [174.61, 220.0, 261.63, 329.63, 440.0],
        [146.83, 220.0, 261.63, 329.63, 392.0],
        [233.08, 293.66, 349.23, 440.0, 523.25],
        [130.81, 196.0, 261.63, 293.66, 329.63],
      ];

      const chord = chords[this.stepIndex % chords.length];
      const now = this.ctx.currentTime + 0.05;

      // Nota grave sostenida
      this.playNote(chord[0], now, 3.8, 0.11);

      // Arpegio delicado
      chord.slice(1).forEach((freq, i) => {
        this.playNote(freq, now + 0.45 * (i + 1), 2.9, 0.08 - i * 0.008);
      });

      this.stepIndex += 1;
      this.loopTimer = window.setTimeout(() => this.scheduleSequence(), 3600);
    }

    async toggle() {
      if (this.isPlaying) {
        this.pause();
        return false;
      }
      await this.play();
      return this.isPlaying;
    }

    async play() {
      if (this.musicUrl) {
        this.initHtmlAudio();
        try {
          await this.audioEl.play();
          this.isPlaying = true;
        } catch (err) {
          this.isPlaying = false;
        }
        return;
      }

      this.initWebAudio();
      if (!this.ctx || !this.masterGain) return;

      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      this.isPlaying = true;
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.75, now + 0.8);

      window.clearTimeout(this.loopTimer);
      this.scheduleSequence();
    }

    pause() {
      this.isPlaying = false;
      window.clearTimeout(this.loopTimer);

      if (this.audioEl) {
        this.audioEl.pause();
      }

      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      }
    }
  }

  window.AmbientMusicController = AmbientMusicController;
})();
