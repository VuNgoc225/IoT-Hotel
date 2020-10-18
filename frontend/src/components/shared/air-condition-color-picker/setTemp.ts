export function setTemp(hue) {
    hue = parseInt(hue);
    var angle = ((hue + 360) - 240) % 360;

    var minAngle = 0; 
    var maxAngle = 240;

    var minValue = 16;
    var maxValue = 32;

    var delta = (maxAngle-minAngle)/(maxValue-minValue);
    var value = Math.round(minValue + angle / delta)
    return value;
  }