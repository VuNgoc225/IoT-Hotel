import React, { useEffect, useState }  from 'react';
import './style.css';
import { pickHexFromGradient } from './utils';
import { Stage, Layer, Rect, Circle, Image, Text} from 'react-konva';
import useImage from 'use-image';
import * as actionTypes from '../../../actionTypes'
import { useDispatch } from 'react-redux';

const circleWidth = 270;
const circleHeight = 220;
const circleThickness = 10;
const dotRadius = 18;
const strokeWidth = 2;
const minAngle = 54;
const maxAngle = 304;
const increaseImageWidth = 88.5;
const increaseImageHeight = 45.26;
const xCenterOfCicleImage = dotRadius + circleWidth/2;
const yCenterOfCicleImage = dotRadius + circleWidth/2;
const minValue = 16;
const maxValue = 32;
const defaultTemp = 24;
const gradient = [
  [
    0,
    "#00BFF5"
  ],
  [
    36.98,
    "#F2EC6A"
  ],
  [
    65.91,
    "#F1FF56"
  ],
  [
    100,
    "#FF7575"
  ]
];
var radiusDragCircle = circleWidth/2-circleThickness/2;
const TO_DEGREES = 180 / Math.PI;


const CircleImage = (props: any): JSX.Element => {
  const [image] = useImage(process.env.REACT_APP_PUBLIC_URL + '/icons/Ellipse 27.svg');
  return <Image image={image} {...props}/>;
};

const DecreaseImage = (props: any): JSX.Element => {
  const [image] = useImage(process.env.REACT_APP_PUBLIC_URL + '/icons/Ellipse 28.svg');
  return <Image image={image} {...props}/>;
};

const IncreaseImage = (props: any): JSX.Element => {
  const [image] = useImage(process.env.REACT_APP_PUBLIC_URL + '/icons/Ellipse 29.svg');
  return <Image image={image} {...props}/>;
};

const MinusImage = (props: any): JSX.Element => {
  const [image] = useImage(process.env.REACT_APP_PUBLIC_URL + '/icons/Pathminus.svg');
  return <Image image={image} {...props}/>;
};

const PlusImage = (props: any): JSX.Element => {
  const [image] = useImage(process.env.REACT_APP_PUBLIC_URL + '/icons/Pathplus.svg');
  return <Image image={image} {...props}/>;
};

interface IMyComponentProps extends Record<any, any> {}

interface IMyComponentState extends Record<any, any> {}

export default function AirConditionTemperaturePicker(props: IMyComponentProps): JSX.Element {
  const temparatureText = React.createRef() as any;
  const [temp, setTemp] = useState(defaultTemp);
  const [tempColor, setTempColor] = useState("hsl(100, 100%, 50%)");
  const [temperatureTextX, setTemperatureTextX] = useState(xCenterOfCicleImage);
  const [temperatureTextY, setTemperatureTextY] = useState(yCenterOfCicleImage);

  const [dragCircleX, setDragCircleX] = useState(dotRadius+circleThickness/2);
  const [dragCircleY, setDragCircleY] = useState(circleWidth/2);

  // Topic Air Condition
  let dispatch = useDispatch()
  let device_topic_temp = props.device.topics.filter(dt => dt.type === 'integer_100');
  let cmd_topics_temp = device_topic_temp.reduce((cmd_toggle, topic) =>{
    if(cmd_toggle === ''){
        return cmd_toggle + topic.cmd_topic;
    }
    return cmd_toggle + ',' + topic.cmd_topic;
  }, '')


  const dragBoundFunc: any = (pos) => {
    var x = xCenterOfCicleImage;
    var y = yCenterOfCicleImage;

    const TO_DEGREES = 180 / Math.PI;
    const angle = Math.atan2(pos.y - y, pos.x - x) * TO_DEGREES;
    var angle360 = (angle + 270)%360;

    angle360 = angle360 > maxAngle ? maxAngle : angle360;
    angle360 = angle360 < minAngle ? minAngle : angle360;

    return {
      x: Math.cos((angle360-270)/TO_DEGREES)*radiusDragCircle + x,
      y: Math.sin((angle360-270)/TO_DEGREES)*radiusDragCircle + y,
    };
  }

  const handleOnDragMove: any = (e) => {
    const pos = {
      x: e.target.x(),
      y: e.target.y(),
    }

    var x = xCenterOfCicleImage;
    var y = yCenterOfCicleImage;

    const angle = Math.atan2(pos.y - y, pos.x - x) * TO_DEGREES;
    var angle360 = (angle + 270)%360;

    angle360 = angle360 > maxAngle ? maxAngle : angle360;
    angle360 = angle360 < minAngle ? minAngle : angle360;

    var delta = (maxAngle-minAngle)/(maxValue-minValue);
    var value = Math.round(minValue + (angle360-minAngle)/ delta)

    setTemp(value);

    setTempColor(`${pickHexFromGradient(gradient, maxAngle-minAngle, angle360-minAngle)}`);

    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: cmd_topics_temp,
          status: temp,
          topic_type: "integer_100"
      }
    })
  }

  const angleToHue: any = (angle360) => {
    const minHue = 0;
    const maxHue = 180;

    var delta = (maxAngle-minAngle)/(maxHue-minHue);
    var value = Math.round(minHue + (angle360-minAngle)/ delta)
    var reverse = maxHue - value;
    return reverse;
  }

  const degreeToAngle: any = (t) => {
    var delta = (maxAngle-minAngle)/(maxValue-minValue);
    var angle360 = (t - minValue) * delta + minAngle;
    return angle360
  }

  const handleIncreaseTemparature: any = (e) => {
    handleChangeTemperature(temp+1);
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: cmd_topics_temp,
          status: temp+1,
          topic_type: "integer_100"
      }
    })
  }

  const handleDecreaseTemparature: any = (e) => {
    handleChangeTemperature(temp-1);
    dispatch({
      type: actionTypes.EXECUTE,
      payload: {
          topic: cmd_topics_temp,
          status: temp-1,
          topic_type: "integer_100"
      }
    })
  }

  const handleChangeTemperature: any = (newTemp) => {
    newTemp = newTemp > maxValue ? maxValue : newTemp;
    newTemp = newTemp < minValue ? minValue : newTemp;

    setTemp(newTemp);
    var angle360 = degreeToAngle(newTemp)
    setTempColor(`${pickHexFromGradient(gradient, maxAngle-minAngle, angle360-minAngle)}`);

    var newDragCircleX = Math.cos((angle360-270)/TO_DEGREES)*radiusDragCircle + xCenterOfCicleImage;
    var newDragCircleY = Math.sin((angle360-270)/TO_DEGREES)*radiusDragCircle + yCenterOfCicleImage;
    setDragCircleX(newDragCircleX);
    setDragCircleY(newDragCircleY);
  }

  useEffect(() => {
    const temperatureTextX = xCenterOfCicleImage - (temparatureText.current ? temparatureText.current.textWidth/2 : 0);
    const temperatureTextY = yCenterOfCicleImage - (temparatureText.current ? temparatureText.current.textHeight/2 : 0);

    setTemperatureTextX(temperatureTextX);
    setTemperatureTextY(temperatureTextY);

    handleChangeTemperature(temp);
  });

  return (
      <div
        className='temperature-picker'
      >
        <div className='temperature-head'>
          <div className='title'>
            Room <br/>
            Temperature
          </div>
          <div className='temperature-room'>
            {temp}&ordm;C
          </div>
      </div>
        <Stage width={300} height={300}>
          <Layer>
            <CircleImage x={dotRadius} y={dotRadius} />
            <Text
              ref={temparatureText}
              text={`${temp? temp+ "°C" : ''}`}

              x={temperatureTextX}
              y={temperatureTextY}
              fontSize={80}
              fontFamily={"Proxima Nova Semi bold"}
              fill={tempColor}
              align={`center`}
            />
            <Circle
              draggable={true}
              x={dragCircleX}
              y={dragCircleY}
              radius={dotRadius-2}
              stroke="#FFFFFF"
              strokeWidth={strokeWidth}
              fill={tempColor}
              dragBoundFunc={dragBoundFunc}
              onDragMove={handleOnDragMove}
            />

            <DecreaseImage
              x={dotRadius + 40}
              y={dotRadius + circleHeight + 4}
            />
            <MinusImage
              x={dotRadius + 40 + increaseImageWidth/2}
              y={dotRadius + circleHeight + 4}
            />
            <Rect
              x={dotRadius + 40}
              y={dotRadius + circleHeight + 4}

              // stroke="black"
              width={increaseImageWidth}
              height={increaseImageHeight}
              onClick={handleDecreaseTemparature}
              onTap={handleDecreaseTemparature}
            />


            <IncreaseImage
              x={dotRadius + circleWidth - increaseImageWidth - 40}
              y={dotRadius + circleHeight + 4}
            />
            <PlusImage
              x={dotRadius + circleWidth - increaseImageWidth/2 - 55}
              y={dotRadius + circleHeight - 6}
            />
            <Rect
              x={dotRadius + circleWidth - increaseImageWidth - 40}
              y={dotRadius + circleHeight + 4}

              // stroke="black"
              width={increaseImageWidth}
              height={increaseImageHeight}
              onClick={handleIncreaseTemparature}
              onTap={handleIncreaseTemparature}
            />
          </Layer>
        </Stage>
      </div>
    );
}
