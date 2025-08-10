import { useState } from "react";
import { tvShows } from "./data";
export default function Items() {
  const [show, setShow] = useState(null);
  const [episode, setEpisode] = useState(null);

  return (
    <div>
      {show ? (
        <div>
          <h4>Episodes:</h4>
          <ul>
            {show.episodes.map((episode) => (
              <li key={episode.number} onClick={() => setEpisode(episode)}>
                {episode.title}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>Click on a show to see its episode list</p>
      )}
      <div>
        {tvShows.map((el, i) => (
          <h2
            key={i}
            onClick={() => {
              setShow(el);
            }}
          >
            {el.name}
          </h2>
        ))}
      </div>
      <div>
        {show && (
          episode ? (
            <div>
              <h4>Selected Episode:</h4>
              <p>{episode.number}</p>
              <p>{episode.title}</p>
              <p>{episode.description}</p>
              <button>Watch Now</button>
            </div>
          ) : (
            <p>Click on an episode to see its details</p>
          )
        )}
        
      </div>
    </div>
  );
}
