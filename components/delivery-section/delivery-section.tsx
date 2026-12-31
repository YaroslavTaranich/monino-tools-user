import { Title } from '../UI';
import DeliveryMap from './delivery-map';
import styles from './delivery-section.module.scss';

function DeliverySection() {
  return (
    <div className={styles.wrapper}>
      <Title variant="secondary" number={2}>
        Доставка инструмента
      </Title>
      <div className={styles.price}>
        <p>
          Воспользуйтесь нашей услугой доставки оборудования и инструментов!
          Обратите внимание, что стоимость доставки может изменяться в
          зависимости от зоны доставки. Адреса, находящиеся за пределами зоны
          доставки, обсуждаются индивидуально. Мы гарантируем удобную доставку
          прямо к вам и легкий процесс возврата оборудования на наш склад.
        </p>
        <p>Стоимость доставки:</p>
        <ul className={styles.zones}>
          <li>
            <span
              className={`${styles.zoneMarker} ${styles.zoneMarker_green}`}
              aria-hidden="true"
            />
            <span>
              <strong>Зелёная зона</strong>
              {' — 600 рублей'}
            </span>
          </li>
          <li>
            <span
              className={`${styles.zoneMarker} ${styles.zoneMarker_yellow}`}
              aria-hidden="true"
            />
            <span>
              <strong>Жёлтая зона</strong>
              {' — 1500 рублей'}
            </span>
          </li>
        </ul>
        <DeliveryMap />
      </div>
    </div>
  );
}

export default DeliverySection;
