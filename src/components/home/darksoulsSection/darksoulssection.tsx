import style from "./darksoulssection.module.css";

export function DarkSoulsSection() {
  return (
    <section className={style.section}>
      <h2 className={style.sectionTitle}>LA TRILOGÍA MALDITA</h2>

      <div className={style.cardGrid}>
        <div className={style.card}>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2QX63PGuak2-WVazLPsxObt7PNEshFK0mbrPcRItDakjdGEb1X76e0JTU5URZO4cvt0Ax-6lGVplwMtZxvQpuzS9BTKXK0y8pzdIIdRBg&s=10" alt=""/>
        </div>

        <div className={style.card}>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLAwkbalLqJYriQf9ST6i2TdpCdtnWWYYQzq-v4_V874HxLfa1l91XGMhSKBkO2o_-rz125VIwY0J5eBqyySC32-zJ-VaPaKacLresf57q&s=10" alt=""/>
        </div>

        <div className={style.card}>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC-aOyzdVFTOVuSLVl_J9W_HtD8ThLCmrXRVmbR4hy9Y-6rfC3KK2Cejlw9m03clHHQZGKWBMyU0UybRjf-3Hh9pifegW_X5rAOWSW_PYA&s=10" alt=""/>
        </div>
      </div>
    </section>
  );
}
