import { connect } from 'react-redux'
import Pusher from "pusher-js";
import React from 'react';
import { DEVICE_BACKEND_STATUS_UPDATED } from "../../actionTypes";

interface State {
}

interface Props {
  backendStatusUpdated: Function
}

class WebSocket extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);

    this.state = {
    }
  }

  componentDidMount(){
    const pusher = new Pusher(
      'your-pusher-key',
      {
        wsHost: `${process.env.REACT_APP_BACKEND_WEBSOCKET_DOMAIN}`,
        wsPort: 6001,
        forceTLS: false,
        wssPort: 6001,
        wsPath: '',
        disableStats: true,
        authEndpoint: `${process.env.REACT_APP_BACKEND_URL}/laravel-websockets/auth`,
        auth: {
          headers: {
            'X-CSRF-Token': "RinqsXXnPwNq5mJ8cut3b7ke6Jf17WYMpU8o0WeR",
            'X-App-ID': 'XX'
          }
        },

      }
    );

    for (let index = 1; index < 16; index++) {
      pusher.subscribe(`Devices.${index}`)
      .bind('updated', (data) => {
        this.props.backendStatusUpdated(data);
        console.log(`Received: `, data);
      });
    }

    pusher.connection.bind('connected', () => {
      console.log(`Connected!`);
    });

    pusher.connection.bind('disconnected', () => {
      console.log(`Diconnected!`);
    });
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
  const { devices } = state.deviceReducer;
  return {
    devices: devices ? devices : []
  }
}

const mapDispatchToProps = (dispatch: any) => {
  return {
    backendStatusUpdated: (data) => {
      dispatch({ type: DEVICE_BACKEND_STATUS_UPDATED, payload: data})
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(WebSocket);
