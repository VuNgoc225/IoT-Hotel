import Pusher from "pusher-js";

export function initPusher(){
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
  )
  pusher.connection.bind('connected', () => {
    console.log(`Connected!`);
  });

  pusher.connection.bind('disconnected', () => {
    console.log(`Diconnected!`);
  });
}
