import { tvShows } from "./data";

export default function SelectedEpisode({ episode }) {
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
  </div>;
}
