# DHT22 dashboard integration

The DHT22 is read from GPIO BCM 4 (physical pin 7) on the Raspberry Pi. The
host-side publisher sends each reading to the Smart Hotel MQTT broker so the
existing `Temperature` device can display both values in the room dashboard.

| Measurement | MQTT status topic | Dashboard device |
| --- | --- | --- |
| Temperature | `showroom/air/temproom/stt` | device 21, `Temperature` |
| Relative humidity | `showroom/air/humidity/stt` | device 21, `Temperature` |

The publisher runs on the Pi host because it needs direct GPIO access. It uses
the virtual environment created for `~/iot-control` and sends retained MQTT
messages, allowing the backend to restore the latest reading when its listener
reconnects.

## Setup

1. Copy the server and frontend `.env.example` files to `.env` and set the same
   non-`guest` MQTT username and password in the server `.env`.
2. Build the local dashboard bundle from `frontend/` with `npm ci --legacy-peer-deps && npm run build`.
   The production config resolves the API and websocket host from the browser's
   Pi address.
3. Start the Pi stack with `docker compose -f docker-compose-pi.yml up -d --build`.
   Nginx serves the production dashboard on port 80. Open `http://<Pi-LAN-IP>/`
   and select **Show room**. The React development server is optional and can be
   started with `--profile development`; Swagger is available with `--profile tools`.
4. Run `php artisan migrate` in the `web` container. The humidity-topic
   migration adds the second status topic to an existing seeded temperature
   device. For a fresh demo database, seed the app once; the seeder includes
   both topics. Do not run the seeder against a database whose device data must
   be preserved because this legacy seeder truncates device tables.
5. Copy `iot/dht22-mqtt.service` to the user's systemd unit directory, reload
   user units, then enable and start `dht22-mqtt.service`.

The unit reads MQTT credentials from the server `.env` and connects to the
broker published on `127.0.0.1:1883`. The dashboard updates through the
existing MQTT listener and websocket channel.
