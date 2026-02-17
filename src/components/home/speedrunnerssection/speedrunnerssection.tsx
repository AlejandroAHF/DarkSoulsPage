import style from "./speedrunnerssection.module.css";

export function SpeedrunnersSection() {
  const runners = [
    { name: "VoidRunner", time: "1:12:34", game: "DS I" },
    { name: "AshenWolf", time: "1:20:10", game: "DS II" },
    { name: "DarkPhantom", time: "1:27:45", game: "DS III" },
    { name: "BloodCrow", time: "1:33:21", game: "DS I" },
    { name: "NightShade", time: "1:40:08", game: "DS III" },
  ];

  return (
    <section className={style.speedrunNeon}>
      <h2 className={style.speedrunTitle}>TOP SPEEDRUNNERS</h2>

      <div className={style.neonStack}>
        {runners.map((r, i) => (
          <div key={i} className={style.neonCard}>
            <span className={style.neonRank}>#{i + 1}</span>
            <div className={style.neonInfo}>
              <h3>{r.name}</h3>
              <p>{r.game}</p>
            </div>
            <span className={style.neonTime}>{r.time}</span>
          </div>
        ))}
      </div>

      <button id={style.btn}>Ver mas</button>
    </section>
  );
}
