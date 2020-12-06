import React from 'react';
import './style.scss';
interface IMyComponentProps extends Record<any, any> {
  device: IDevice
}

export default function Temperature(props: IMyComponentProps): JSX.Element {
  const temperature_topic = props.device.topics.find(dt => dt.type === 'integer_100');
  const temp = temperature_topic.status;

  const tempText = temp ? (
    <span>{temp}&ordm;C</span>
  ) : "--"

  return (
      <div
        className='temperature-device'
      >
        <div className='temperature-head'>
          <div className='title'>
            Room <br/>
            Temperature
          </div>
          <div className='temperature-room'>
            {tempText}
          </div>
      </div>
      </div>
    );
}
