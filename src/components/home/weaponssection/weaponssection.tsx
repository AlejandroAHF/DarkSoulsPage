import style from "./weaponssection.module.css";

export function WeaponsSection() {
  const weapons = [
    { name: "Espada del Abismo", type: "Espadón" },
    { name: "Gran Hacha Negra", type: "Hacha pesada" },
    { name: "Lanza del Dragón", type: "Lanza" },
    { name: "Guadaña del Vacío", type: "Guadaña" },
    { name: "Espadón del Rey sin Nombre", type: "Espadón" },
  ];

  return (
    <section className={style.weaponsSection}>
      <h2 className={style.weaponsTitle}>ARSENAL MALDITO</h2>

      <div className={style.weaponsBox}>
        {weapons.map((w, i) => (
          <div key={i} className={style.weaponRow}>
            <span className={style.weaponName}>{w.name}</span>
            <span className={style.weaponType}>{w.type}</span>
          </div>
        ))}
      </div>

      <button id={style.btn}>Ver mas</button>
    </section>
  );
}
