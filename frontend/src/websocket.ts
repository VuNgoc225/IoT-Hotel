import Pusher from "pusher-js";

export function initPusher(){
  const backendUrl = process.env.REACT_APP_BACKEND_URL || `http://${window.location.hostname}:8000`;
  const websocketHost = process.env.REACT_APP_BACKEND_WEBSOCKET_DOMAIN || window.location.hostname;
  const pusher = new Pusher(
    process.env.REACT_APP_PUSHER_KEY || 'your-pusher-key',
    {
      wsHost: websocketHost,
      wsPort: 6001,
      forceTLS: false,
      wssPort: 6001,
      wsPath: '',
      disableStats: true,
      authEndpoint: `${backendUrl}/api/broadcasting/auth`,
      auth: {
        headers: {
          'X-CSRF-Token': "RinqsXXnPwNq5mJ8cut3b7ke6Jf17WYMpU8o0WeR",
          'X-App-ID': 'XX'
        }
      },

    }
  )
  pusher.connection.bind('connected', () => {
    console.log(`Connected!`);
  });

  pusher.connection.bind('disconnected', () => {
    console.log(`Diconnected!`);
  });
}
