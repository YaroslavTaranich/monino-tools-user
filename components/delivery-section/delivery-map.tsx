'use client';

import { useEffect, useRef, useState } from 'react';

function DeliveryMap() {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = container.current;
    if (!target || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        setVisible(true);
      }
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} style={{ minHeight: 400 }}>
      {visible && (
        <iframe
          src="https://yandex.ru/map-widget/v1/?um=constructor%3Abafc30a58065f10b8416e37beeba041c019975bfdd91bde418a9b2e7296a5edc&amp;source=constructor"
          width="100%"
          height="400"
          frameBorder="0"
          title="карта доставки"
        />
      )}
    </div>
  );
}

export default DeliveryMap;
