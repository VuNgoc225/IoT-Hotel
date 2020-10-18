import * as _ from "lodash";

const TO_DEGREES = 180 / Math.PI;

export const normalizeAngle = (angle) => {
  const mod = angle % 360;

  return mod < 0 ? 360 + mod : mod;
};

export const getRotationFromCoords = ({ x, y }, rect) => {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  return Math.atan2(y - cy, x - cx) * TO_DEGREES;
};

export const noop = () => {};

export const pickHexFromGradient = (gradientsHex, angleRange, angle) => {
  var value = angle/angleRange*100;
  var gradient: any = []
  _.each(gradientsHex, function(item, index: number) {
    gradient[index] = [
      item[0],
      _.values(hexToRgb(item[1]))
     ]
  });

  var firstIndex = _.findIndex(gradient, function(o: any) { return o[0] <= value; });
  var secondIndex = _.findIndex(gradient, function(o: any) { return o[0] >= value && o[0] > 0; });

  //Get the two closest colors
  var firstcolor = gradient[firstIndex][1];
  var secondcolor = gradient[secondIndex][1];
  
  //Calculate ratio between the two closest colors
  var firstcolor_x = angleRange*(gradient[firstIndex][0]/100);
  var secondcolor_x = angleRange*(gradient[secondIndex][0]/100) - firstcolor_x;
  var slider_x = angleRange*(value/100) - firstcolor_x;
  var ratio = slider_x/secondcolor_x
  
  var range = (gradient[secondIndex][0] - gradient[firstIndex][0])/100*angleRange;
  var valueAngle = angle - gradient[firstIndex][0]/100*angleRange;
  var ratio = valueAngle/range

  //Get the color with pickHex(thx, less.js's mix function!)
  var result = pickHex( secondcolor, firstcolor, ratio );
                 
  return 'rgb('+result.join()+')';
}

function pickHex(color1, color2, weight) {
  var p = weight;
  var w = p * 2 - 1;
  // var w1 = (w/1+1) / 2;
  var w1 = weight;
  var w2 = 1 - w1;
  var rgb = [Math.round(color1[0] * w1 + color2[0] * w2),
      Math.round(color1[1] * w1 + color2[1] * w2),
      Math.round(color1[2] * w1 + color2[2] * w2)];
  return rgb;
}

function hexToRgb(hex) {
  var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}