
import { DarkSoulsSection } from "../../components/home/darksoulsSection/darksoulssection";
import { SpeedrunnersSection } from "../../components/home/speedrunnerssection/speedrunnerssection";
import { WeaponsSection } from "../../components/home/weaponssection/weaponssection";
import style from "./home.module.css";

export default function Home() {
  return (
    <>
      <div className={style.bgLayer}></div>

      <div className={style.fogWrapper}>
        <div className={`${style.fogLayer} ${style.fogLayer2}`}></div>
        <div className={`${style.fogLayer} ${style.fogLayer2}`}></div>
      </div>

      <main className={style.home}>
        <DarkSoulsSection/>
        <WeaponsSection/>
        <SpeedrunnersSection/>
      </main>
    </>
  );
}
