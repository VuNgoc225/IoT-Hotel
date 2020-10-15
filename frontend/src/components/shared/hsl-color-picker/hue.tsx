import React from 'react'

class Hue extends React.Component{
  constructor({hue, saturation, lightness, setHue}){
    super({hue, saturation, lightness, setHue});
    const padding = 60;
    const innerSize = 300;
    this.radius = innerSize/2;
    this.outterSize = innerSize + padding;
    this.centerOffset = this.outterSize/2;
    
    this.state = {
    dragging: false
    }
    
    // These are set in the render method
    this.canvas = null;
    this.selector = null;
  }
}

