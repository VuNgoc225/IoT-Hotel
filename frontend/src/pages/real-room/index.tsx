import React from 'react'
import { Accordion } from '../../components/shared/accordion'
import OnOffLight from './light-on-off'
import BrightLight from './bright-light'
import { FETCH_DEVICES } from '../../actionTypes'
import { connect } from 'react-redux'
import * as constants from '../../constants'
import RgbLight from './light-rgb'
import styles from './index.module.scss'


interface IRealRoom{
    devices?: Array<IDevice>;
    fetchDevices?: Function
}

class RealRoom extends React.Component<IRealRoom>{
    render(){        
        const devices: Array<IDevice> | undefined = this.props.devices;
        let content = (
            <div>
            </div>
        )

        if(devices !== undefined){
            let devicesLayouts = devices.map(device => 
                getDeviceLayout(device)    
            )
            content = (
                <div>
                    {devicesLayouts}
                </div>
            )
        }else{
            content = (
                <div>Devices not found!</div>
            )
        }

        return(
            <div>
                {/* {TODO: Select room } */}
                {/* {TODO: Lan dau tien load,  Accordion khong mo - max-height == 0} */}
                <Accordion 
                    title="Lights"
                    isOpen={true}
                    content={content}
                />
            </div>
        )
    }
}

function mapStateToProps(state: any){
    const { devices } = state.deviceReducer;
    return {
      devices: devices ? devices : []
    }
}

const mapDispatchToProps = (dispatch: any) => {
    return {
      fetchDevices: () => dispatch({ type: FETCH_DEVICES})
    }
  }

export default connect(mapStateToProps, mapDispatchToProps)(RealRoom);

function getDeviceLayout(device: IDevice){
    if(device.type === constants.LIGHT){
        return (<OnOffLight key={device.id} device={device} ></OnOffLight>)
    }
    if(device.type === constants.BRIGHT_LIGHT){
        return (<BrightLight key={device.id} device={device}></BrightLight>)
    }
    if(device.type === constants.RGB_LIGHT){
        return (<RgbLight key={device.id}></RgbLight>)
    }
}