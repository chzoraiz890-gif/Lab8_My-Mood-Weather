import { useState, useEffect } from 'react';
import happy from './emojis/happy.png';
import like from './emojis/like.png';
import sad from './emojis/sad.png';
import love from './emojis/love.png';

const moods = [
  { name: 'Happy', image: happy },
  { name: 'Like', image: like },
  { name: 'Sad', image: sad },
  { name: 'Love', image: love }
];

const startCounts = { Happy: 0, Like: 0, Sad: 0, Love: 0 };

const WeatherMoodWidget = ({ weather, image }) => {
  const [counts, setCounts] = useState(startCounts);
  const [message, setMessage] = useState('How does this weather make you feel?');

  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);

  const addMood = (mood) => {
    setCounts((old) => ({ ...old, [mood]: old[mood] + 1 }));
  };

  // Runs after the first render and every time the counts change
  useEffect(() => {
    const clicks = Object.values(counts).reduce((sum, n) => sum + n, 0);
    if (clicks === 0) return;

    const top = Object.keys(counts).reduce((a, b) => (counts[b] > counts[a] ? b : a));
    setMessage(`Your top mood for ${weather} weather: ${top}`);
  }, [counts, weather]);

  return (
    <div className="card">
      <h2>{weather}</h2>
      <img className="main-emoji" src={image} alt={`${weather} mood`} />
      <p>{message}</p>

      <div className="buttons">
        {moods.map((mood) => (
          <button key={mood.name} onClick={() => addMood(mood.name)}>
            <img src={mood.image} alt="" />
            <span>{mood.name}: {counts[mood.name]}</span>
          </button>
        ))}
      </div>

      <p><b>Total clicks: {total}</b></p>
    </div>
  );
};

export default WeatherMoodWidget;
