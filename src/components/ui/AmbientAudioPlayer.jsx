import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import './AmbientAudioPlayer.css';

export const AmbientAudioPlayer = ({ isPlaying, onToggle, volume, onVolumeChange }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`ambient-audio-pill ${isPlaying ? 'is-playing' : ''}`}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <button
        type="button"
        onClick={onToggle}
        className="audio-toggle-btn"
        title={isPlaying ? 'Pause Kyoto Ambient Synth' : 'Play Kyoto Ambient Synth'}
        aria-label={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
      >
        {isPlaying ? <Pause size={13} /> : <Play size={13} style={{ marginLeft: '1px' }} />}
      </button>

      <div className="audio-meta" onClick={onToggle}>
        <span className="audio-kanji font-jp">音</span>
        <span className="audio-label font-mono">
          {isPlaying ? 'JAPANESE LO-FI' : 'PLAY LO-FI'}
        </span>
      </div>

      {/* Live 4-bar Equalizer */}
      <div className={`audio-eq ${isPlaying ? 'is-active' : ''}`} aria-hidden="true">
        <span className="eq-bar" />
        <span className="eq-bar" />
        <span className="eq-bar" />
        <span className="eq-bar" />
      </div>

      {/* Hover Volume Slider */}
      <div className={`audio-volume-wrap ${expanded ? 'is-visible' : ''}`}>
        <button
          type="button"
          className="audio-mute-btn"
          onClick={() => onVolumeChange(volume > 0 ? 0 : 0.65)}
          aria-label="Toggle mute"
        >
          {volume === 0 ? <VolumeX size={12} /> : <Volume2 size={12} />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.02"
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="audio-volume-slider"
          aria-label="Ambient volume"
        />
      </div>
    </div>
  );
};
