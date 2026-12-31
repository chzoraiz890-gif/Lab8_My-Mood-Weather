import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import WeatherMoodWidget from './WeatherMoodWidget.js';
import happy from './emojis/happy.png';
import sad from './emojis/sad.png';
import like from './emojis/like.png';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>My Mood Weather Widget</h1>
    <div className="widgets">
      <WeatherMoodWidget weather="Sunny" image={happy} />
      <WeatherMoodWidget weather="Rainy" image={sad} />
      <WeatherMoodWidget weather="Cloudy" image={like} />
    </div>
  </StrictMode>
);
