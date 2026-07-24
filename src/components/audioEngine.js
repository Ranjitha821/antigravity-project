class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    
    // Nodes for Space Drone
    this.droneGain = null;
    this.droneOscs = [];
    this.droneFilter = null;
    this.droneLfo = null;
    
    // Nodes for Cosmic Rain
    this.rainSource = null;
    this.rainGain = null;
    this.rainFilter = null;
    
    // Nodes for Chimes
    this.chimesGain = null;
    this.chimesTimer = null;
    this.chimesEnabled = false;
    
    // Volumes
    this.volumes = {
      master: 0.7,
      drone: 0.5,
      rain: 0.0,
      chimes: 0.0,
    };
  }

  init() {
    if (this.ctx) return;
    
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      console.warn("Web Audio API is not supported in this browser.");
      return;
    }
    
    this.ctx = new AudioContextClass();
    
    // Master volume control
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.volumes.master;
    
    // Create a global delay line for ambient space (reverb simulator)
    this.delayNode = this.ctx.createDelay(2.0);
    this.delayGain = this.ctx.createGain();
    this.delayNode.delayTime.value = 0.6; // 600ms delay
    this.delayGain.gain.value = 0.4;     // feedback volume
    
    // Connect feedback path
    this.delayNode.connect(this.delayGain);
    this.delayGain.connect(this.delayNode);
    
    // Connect to destination
    this.masterGain.connect(this.ctx.destination);
    this.delayNode.connect(this.masterGain);
    
    // Create nodes for sub-engines
    this.setupDrone();
    this.setupRain();
    this.setupChimes();
  }

  setupDrone() {
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = 0; // Start silent
    this.droneGain.connect(this.masterGain);
    
    // Filter to make drone warm and low
    this.droneFilter = this.ctx.createBiquadFilter();
    this.droneFilter.type = "lowpass";
    this.droneFilter.frequency.value = 180;
    this.droneFilter.Q.value = 1.5;
    this.droneFilter.connect(this.droneGain);
    
    // Low Frequency Oscillator to modulate filter frequency (creates motion)
    this.droneLfo = this.ctx.createOscillator();
    this.droneLfo.type = "sine";
    this.droneLfo.frequency.value = 0.08; // Very slow sweep: 12 seconds per cycle
    
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 60; // Swells filter between 120Hz and 240Hz
    
    this.droneLfo.connect(lfoGain);
    lfoGain.connect(this.droneFilter.frequency);
    
    // Main voices: detuned sawtooth waves
    const frequencies = [55.0, 55.2, 110.0, 220.1]; // detuned A1, A2, A3
    
    frequencies.forEach((freq) => {
      const osc = this.ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = freq;
      
      const oscGain = this.ctx.createGain();
      oscGain.gain.value = 0.15; // Blend level per osc
      
      osc.connect(oscGain);
      oscGain.connect(this.droneFilter);
      osc.start();
      this.droneOscs.push(osc);
    });
    
    this.droneLfo.start();
  }

  setupRain() {
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0; // Start silent
    this.rainGain.connect(this.masterGain);
    
    // Create procedural white noise
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    
    this.rainSource = this.ctx.createBufferSource();
    this.rainSource.buffer = noiseBuffer;
    this.rainSource.loop = true;
    
    // Create filter for rain/wind (ambient bandpass filter)
    this.rainFilter = this.ctx.createBiquadFilter();
    this.rainFilter.type = "bandpass";
    this.rainFilter.frequency.value = 750;
    this.rainFilter.Q.value = 0.7;
    
    // Slow rain filter modulation (wind howling simulator)
    const windLfo = this.ctx.createOscillator();
    windLfo.type = "sine";
    windLfo.frequency.value = 0.05; // 20 seconds cycle
    
    const windLfoGain = this.ctx.createGain();
    windLfoGain.gain.value = 250; // Sweeps center freq between 500Hz and 1000Hz
    
    windLfo.connect(windLfoGain);
    windLfoGain.connect(this.rainFilter.frequency);
    
    this.rainSource.connect(this.rainFilter);
    this.rainFilter.connect(this.rainGain);
    
    windLfo.start();
    this.rainSource.start();
  }

  setupChimes() {
    this.chimesGain = this.ctx.createGain();
    this.chimesGain.gain.value = 0; // Start silent
    this.chimesGain.connect(this.masterGain);
  }

  triggerSingleChime() {
    if (!this.ctx || !this.chimesEnabled) return;
    
    // Pentatonic scale frequencies for a harmonious sound
    const scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50]; // C5, D5, E5, G5, A5, C6
    const randomFreq = scale[Math.floor(Math.random() * scale.length)];
    
    // Synth configuration for chime
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.value = randomFreq;
    
    // Fast attack, slow decay envelope
    const now = this.ctx.currentTime;
    oscGain.gain.setValueAtTime(0, now);
    // Instant attack
    oscGain.gain.linearRampToValueAtTime(0.35, now + 0.03);
    // Long exponential decay (ring out like metal)
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);
    
    osc.connect(oscGain);
    
    // Connect chime to dry output AND to the global delay for rich echo
    oscGain.connect(this.chimesGain);
    oscGain.connect(this.delayNode);
    
    osc.start(now);
    osc.stop(now + 4.6);
  }

  startChimeScheduler() {
    if (this.chimesTimer) return;
    
    const scheduleNext = () => {
      // Trigger chime after a random interval between 2 and 6 seconds
      const randomInterval = 2000 + Math.random() * 4000;
      this.chimesTimer = setTimeout(() => {
        if (this.chimesEnabled) {
          this.triggerSingleChime();
          scheduleNext();
        }
      }, randomInterval);
    };
    
    scheduleNext();
  }

  stopChimeScheduler() {
    if (this.chimesTimer) {
      clearTimeout(this.chimesTimer);
      this.chimesTimer = null;
    }
  }

  // API Methods
  resumeContext() {
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  setVolume(type, val) {
    this.volumes[type] = val;
    this.resumeContext();
    
    if (!this.ctx) return;
    
    const now = this.ctx.currentTime;
    
    if (type === "master" && this.masterGain) {
      this.masterGain.gain.linearRampToValueAtTime(val, now + 0.1);
    } else if (type === "drone" && this.droneGain) {
      this.droneGain.gain.linearRampToValueAtTime(val, now + 0.2);
    } else if (type === "rain" && this.rainGain) {
      this.rainGain.gain.linearRampToValueAtTime(val, now + 0.3);
    } else if (type === "chimes") {
      this.chimesGain.gain.linearRampToValueAtTime(val, now + 0.1);
      if (val > 0) {
        this.chimesEnabled = true;
        this.startChimeScheduler();
      } else {
        this.chimesEnabled = false;
        this.stopChimeScheduler();
      }
    }
  }

  playBreathingCue(phase) {
    if (!this.ctx) return;
    this.resumeContext();
    
    const now = this.ctx.currentTime;
    
    // Play a gentle harmonized chord or sweep matching the phase
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const cueGain = this.ctx.createGain();
    
    cueGain.gain.setValueAtTime(0, now);
    cueGain.connect(this.masterGain);
    cueGain.connect(this.delayNode);
    
    osc1.connect(cueGain);
    osc2.connect(cueGain);
    
    if (phase === "inhale") {
      // Ascending sweep
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(261.63, now); // C4
      osc1.frequency.exponentialRampToValueAtTime(523.25, now + 3.0); // Sweep to C5
      
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(329.63, now); // E4
      osc2.frequency.exponentialRampToValueAtTime(659.25, now + 3.0); // Sweep to E5
      
      cueGain.gain.linearRampToValueAtTime(0.2, now + 0.1);
      cueGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);
      
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 3.6);
      osc2.stop(now + 3.6);
      
    } else if (phase === "hold") {
      // Stable high frequency glass bell chime
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(880.00, now); // A5
      
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(1318.51, now); // E6
      
      cueGain.gain.linearRampToValueAtTime(0.15, now + 0.05);
      cueGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
      
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 2.6);
      osc2.stop(now + 2.6);
      
    } else if (phase === "exhale") {
      // Descending calming sweep
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(523.25, now); // C5
      osc1.frequency.exponentialRampToValueAtTime(261.63, now + 3.0); // Sweep to C4
      
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(440.00, now); // A4
      osc2.frequency.exponentialRampToValueAtTime(220.00, now + 3.0); // Sweep to A3
      
      cueGain.gain.linearRampToValueAtTime(0.2, now + 0.1);
      cueGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);
      
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 3.6);
      osc2.stop(now + 3.6);
    }
  }
}

export default AudioEngine;
