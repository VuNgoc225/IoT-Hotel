#!/usr/bin/env python3
"""Publish DHT22 readings to the Smart Hotel MQTT status topics."""

import logging
import os
import time

import adafruit_dht
import board
import paho.mqtt.client as mqtt


BROKER_HOST = os.environ.get("DHT_MQTT_HOST", "127.0.0.1")
BROKER_PORT = int(os.environ.get("DHT_MQTT_PORT", "1883"))
MQTT_USERNAME = os.environ.get("DHT_MQTT_USERNAME", os.environ.get("mqtt_username", ""))
MQTT_PASSWORD = os.environ.get("DHT_MQTT_PASSWORD", os.environ.get("mqtt_password", ""))
PUBLISH_INTERVAL = max(2.5, float(os.environ.get("DHT_INTERVAL_SECONDS", "2.5")))
CLIENT_ID = os.environ.get("DHT_MQTT_CLIENT_ID", "raspi5-dht22")

TEMPERATURE_TOPIC = "showroom/air/temproom/stt"
HUMIDITY_TOPIC = "showroom/air/humidity/stt"


def main():
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(message)s",
    )

    sensor = adafruit_dht.DHT22(board.D4, use_pulseio=False)
    client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=CLIENT_ID)
    if MQTT_USERNAME:
        client.username_pw_set(MQTT_USERNAME, MQTT_PASSWORD)

    loop_started = False
    try:
        client.connect(BROKER_HOST, BROKER_PORT, keepalive=60)
        client.loop_start()
        loop_started = True
        logging.info("Publishing DHT22 readings to %s:%s", BROKER_HOST, BROKER_PORT)

        while True:
            try:
                temperature = sensor.temperature
                humidity = sensor.humidity
            except RuntimeError as error:
                logging.warning("DHT22 read failed; retrying: %s", error)
            else:
                if temperature is None or humidity is None:
                    logging.warning("DHT22 returned an empty reading")
                else:
                    try:
                        temperature_result = client.publish(
                            TEMPERATURE_TOPIC,
                            f"{temperature:.1f}",
                            qos=1,
                            retain=True,
                        )
                        humidity_result = client.publish(
                            HUMIDITY_TOPIC,
                            f"{humidity:.1f}",
                            qos=1,
                            retain=True,
                        )
                        temperature_result.wait_for_publish(timeout=5)
                        humidity_result.wait_for_publish(timeout=5)
                        logging.info("Temperature %.1f C, humidity %.1f%%", temperature, humidity)
                    except Exception:
                        logging.exception("Could not publish DHT22 readings")

            time.sleep(PUBLISH_INTERVAL)
    finally:
        if loop_started:
            client.loop_stop()
        client.disconnect()
        sensor.exit()


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        pass
