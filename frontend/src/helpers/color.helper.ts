import { HSL_S, HSL_L} from '../constants'
import colorsys from 'colorsys'

export function hsltoString(hsl: Hsl | undefined, alpha?: number){
    if(hsl !== undefined){
			if(alpha){
				return `hsla(${hsl.hue}, ${hsl.saturation}%, ${hsl.luminosity}%, ${alpha})`;
			}
      return `hsl(${hsl.hue}, ${hsl.saturation}%, ${hsl.luminosity}%)`;
    }else{
      return '';
    }
}

export function generateHsl(hsl: Hsl, type: typeof HSL_S | typeof HSL_L){
	let color_range = [0, 50, 100];
	if(type === HSL_S){
			return color_range.reduce((acc, saturation, idx) => {
					if(idx === color_range.length - 1){
							return acc += `hsl(${hsl.hue}, ${saturation}%, ${hsl.luminosity}%))`
					}
					return acc += `hsl(${hsl.hue}, ${saturation}%, ${hsl.luminosity}%),`
			}, 'linear-gradient(to right, ');
	}
	if(type === HSL_L){
			return color_range.reduce((acc, luminosity, idx) => {
					if(idx === color_range.length - 1){
							return acc += `hsl(${hsl.hue}, ${hsl.saturation}%, ${luminosity}%))`
					}
					return acc += `hsl(${hsl.hue}, ${hsl.saturation}%, ${luminosity}%),`
			}, 'linear-gradient(to right, ')
	}
}

export function hexToRgbA(hexColor: string | undefined = "#fff", alpha: number = 0.5){
  if(hexColor !== undefined){
    let rgb = colorsys.hexToRgb(hexColor);
    return rgb ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`: 'rgba(255,255,255)'
  }
  return `rgba(255,255,255)`;
}
