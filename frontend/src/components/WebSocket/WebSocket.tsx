import { connect } from 'react-redux'
import Pusher from "pusher-js";
import React from 'react';
import { DEVICE_BACKEND_STATUS_UPDATED } from "../../actionTypes";
import * as _ from "lodash";

interface State {
  pusher?: any
}

interface Props {
  deviceIds?: any,
  backendStatusUpdated: Function
}

class WebSocket extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    const token = localStorage.getItem('token');
    const backendUrl = process.env.REACT_APP_BACKEND_URL || `http://${window.location.hostname}:8000`;
    const websocketHost = process.env.REACT_APP_BACKEND_WEBSOCKET_DOMAIN || window.location.hostname;
    const pusher = new Pusher(
      process.env.REACT_APP_PUSHER_KEY || 'your-pusher-key',
      {
        wsHost: websocketHost,
        wsPort: parseInt(`${process.env.REACT_APP_BACKEND_WEBSOCKET_WS_PORT}`),
        forceTLS: false,
        wssPort: parseInt(`${process.env.REACT_APP_BACKEND_WEBSOCKET_WSS_PORT}`),
        wsPath: `${process.env.REACT_APP_BACKEND_WEBSOCKET_PATH}`,
        disableStats: true,
        authEndpoint: `${backendUrl}/api/broadcasting/auth`,
        auth: {
          headers: {
            "Accept": "application/json",
            'Authorization': 'Bearer ' + token
          }
        },
      }
    );

    this.state = {
      pusher: pusher
    }
  }

  componentDidMount(){
    this.state.pusher.connection.bind('connected', () => {
      console.log(`Connected!`);
    });

    this.state.pusher.connection.bind('disconnected', () => {
      console.log(`Diconnected!`);
    });

    this.subcribeDevices();
  }

  subcribeDevices(){
    this.props.deviceIds && this.props.deviceIds.forEach(deviceId => {
      console.log(deviceId)
      this.state.pusher.subscribe(`private-Devices.${deviceId}`)
      .bind('updated', (data) => {
        this.props.backendStatusUpdated(data);
        console.log(`Received: `, data);
      });
    });
  }

  shouldComponentUpdate(nextProps, nextState){
    if(_.isEqual(nextProps.deviceIds, this.props.deviceIds)){
      return false
    }

    this.props.deviceIds && this.props.deviceIds.forEach(deviceId => {
      this.state.pusher.unsubscribe(`Devices.${deviceId}`);
    });

    return true
  }

  componentDidUpdate(){
    this.subcribeDevices();
  }

  render() {
    return (
      <div>
        { this.props.children }
      </div>
    );
  }
}

function mapStateToProps(state: any){
  return {}
}

const mapDispatchToProps = (dispatch: any) => {
  return {
    backendStatusUpdated: (data) => {
      dispatch({ type: DEVICE_BACKEND_STATUS_UPDATED, payload: data})
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(WebSocket);
