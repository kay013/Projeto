import { useEffect, useState } from "react";
import "../css/series.css";
import { listarSeries } from "../js/series";

export default function Series() {
  const [series, setSeries] = useState([]);

  useEffect(() => {
    listarSeries(setSeries);
  }, []);

  return (
    <div className="lista">
      <h2>Séries</h2>
      {series.map(s => (
        <div key={s.id} className="card">{s.titulo}</div>
      ))}
    </div>
  );
}
