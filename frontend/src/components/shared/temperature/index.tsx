import React from 'react';
import './style.scss';
interface IMyComponentProps extends Record<any, any> {
  device: IDevice
}

export default function Temperature(props: IMyComponentProps): JSX.Element {
  const temperatureTopic = props.device.topics.find(
    topic => topic.stt_topic === 'showroom/air/temproom/stt'
  ) || props.device.topics.find(topic => topic.type === 'integer_100');
  const humidityTopic = props.device.topics.find(
    topic => topic.stt_topic === 'showroom/air/humidity/stt'
  );

  const temperature = temperatureTopic?.status;
  const humidity = humidityTopic?.status;
  const temperatureText = temperature !== null && temperature !== undefined && temperature !== ''
    ? `${temperature}°C`
    : '--';
  const humidityText = humidity !== null && humidity !== undefined && humidity !== ''
    ? `${humidity}%`
    : '--';

  return (
    <div className="temperature-device" aria-label="Room environment">
      <div className="temperature-head">
        <span className="title">Temperature</span>
        <output className="temperature-room" aria-label={`Room temperature ${temperatureText}`} aria-live="polite">
          {temperatureText}
        </output>
      </div>
      <div className="temperature-head">
        <span className="title">Humidity</span>
        <output className="temperature-room" aria-label={`Room humidity ${humidityText}`} aria-live="polite">
          {humidityText}
        </output>
      </div>
    </div>
  );
}
