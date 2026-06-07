import { useState, useEffect } from "react";

const ikonlar = (iconCode) => {
  const kod = iconCode?.slice(0, 2);
  const gece = iconCode?.endsWith("n");
  const map = {
    "01": gece ? "/animated/night.svg" : "/animated/day.svg",
    "02": gece ? "/animated/cloudy-night-1.svg" : "/animated/cloudy-day-1.svg",
    "03": "/animated/cloudy.svg",
    "04": "/animated/cloudy.svg",
    "09": "/animated/rainy-5.svg",
    "10": gece ? "/animated/rainy-6.svg" : "/animated/rainy-3.svg",
    "11": "/animated/thunder.svg",
    "13": "/animated/snowy-3.svg",
    "50": "/animated/cloudy.svg",
  };
  return map[kod] || "/animated/day.svg";
};

const TempGraph = ({ hourly = [] }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (hourly.length === 0) return null;

  const cardWidth = isMobile ? 80 : 160;
  const graphHeight = isMobile ? 60 : 120;
  const graphWidth = hourly.length * cardWidth;

  const temps = hourly.map((h) => Math.round(h.main.temp));
  const minTemp = Math.min(...temps);
  const maxTemp = Math.max(...temps);
  const range = maxTemp - minTemp || 1;

  const pointsData = temps.map((t, i) => ({
    x: i * cardWidth + cardWidth / 2,
    y: graphHeight - ((t - minTemp) / range) * (graphHeight - (isMobile ? 20 : 60)) - (isMobile ? 10 : 20),
    temp: t,
  }));

  const linePath = [
    `M 0 ${pointsData[0]?.y}`,
    ...pointsData.map((p) => `L ${p.x} ${p.y}`),
    `L ${graphWidth} ${pointsData[pointsData.length - 1]?.y}`,
  ].join(" ");

  const fillPath = [
    `M 0 ${graphHeight}`,
    `L 0 ${pointsData[0]?.y}`,
    ...pointsData.map((p) => `L ${p.x} ${p.y}`),
    `L ${graphWidth} ${pointsData[pointsData.length - 1]?.y}`,
    `L ${graphWidth} ${graphHeight}`,
    "Z",
  ].join(" ");

  return (
    <div className="lokasyon-tahmin">
      <div className="lokasyon-saatlik-liste">
        <div style={{ width: graphWidth, position: "relative", flexShrink: 0 }}>

          {isMobile && (
            <>
              <div style={{ display: "flex", marginBottom: 4 }}>
                {hourly.map((item) => {
                  const hour = new Date(item.dt_txt).toLocaleTimeString("tr-TR", {
                    hour: "2-digit", minute: "2-digit",
                  });
                  return (
                    <div key={item.dt} style={{ width: cardWidth, flexShrink: 0, textAlign: "center", fontSize: 11, color: "#7a8fb0", fontWeight: 600 }}>
                      {hour}
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", marginBottom: 4 }}>
                {hourly.map((item) => (
                  <div key={item.dt} style={{ width: cardWidth, flexShrink: 0, textAlign: "center" }}>
                    <img src={ikonlar(item.weather[0].icon)} alt="" style={{ width: 32, height: 32 }} />
                  </div>
                ))}
              </div>
            </>
          )}

          <svg width={graphWidth} height={graphHeight} style={{ display: "block" }}>
            <path d={fillPath} fill="rgba(245,158,11,0.18)" />
            <path
              d={linePath}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {pointsData.map((p, i) => (
              <text
                key={i}
                x={p.x}
                y={p.y - (isMobile ? 4 : 10)}
                textAnchor="middle"
                fill="#ffffff"
                fontSize={isMobile ? 11 : 12}
                fontWeight="700"
              >
                {p.temp}°
              </text>
            ))}
          </svg>

          {!isMobile && (
            <div style={{ display: "flex" }}>
              {hourly.map((item) => {
                const hour = new Date(item.dt_txt).toLocaleTimeString("tr-TR", {
                  hour: "2-digit", minute: "2-digit",
                });
                return (
                  <div key={item.dt} className="lokasyon-saatlik-ogesi" style={{ width: cardWidth, flexShrink: 0 }}>
                    <img src={ikonlar(item.weather[0].icon)} alt="" className="lokasyon-saatlik-ikon" />
                    <span className="lokasyon-saatlik-zaman">{hour}</span>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default TempGraph;