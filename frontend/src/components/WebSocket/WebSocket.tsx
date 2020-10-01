import React from 'react';
import Pusher from "pusher-js"

interface State {
}

interface Props {

}

export default class WebSocket extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);

    this.state = {
    }
  }

  componentDidMount(){
    const pusher = new Pusher(
      'your-pusher-key',
      {
        wsHost: `localhost`,
        wsPort: 6001,
        forceTLS: false,
        wssPort: 6001,
        wsPath: '',
        disableStats: true,
        authEndpoint: 'http://localhost:8000/laravel-websockets/auth',
        auth: {
          headers: {
            'X-CSRF-Token': "RinqsXXnPwNq5mJ8cut3b7ke6Jf17WYMpU8o0WeR",
            'X-App-ID': 'XX'
          }
        },

      }
    );

    pusher.subscribe('Devices.1')
      .bind('updated', (data) => {
        console.log(`Received: `, data);
      });

    pusher.bind('connected', () => {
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
