import * as constants from '../../constants';

export interface IEnvironmentReading {
  temperature: number | null;
  humidity: number | null;
  sensor: IDevice | null;
}

function readNumber(value: string | null | undefined): number | null {
  if (value === null || value === undefined || value.trim() === '') return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function getEnvironmentReading(devices: IDevice[]): IEnvironmentReading {
  const sensor = devices.find(device => device.type === constants.TEMPERATURE) ?? null;
  if (!sensor) return { temperature: null, humidity: null, sensor: null };

  const temperatureTopic = sensor.topics.find(
    topic => topic.stt_topic === 'showroom/air/temproom/stt'
  ) ?? sensor.topics.find(topic => topic.type === 'integer_100' && !topic.stt_topic?.toLowerCase().includes('humidity'));
  const humidityTopic = sensor.topics.find(
    topic => topic.stt_topic === 'showroom/air/humidity/stt'
  ) ?? sensor.topics.find(topic => topic.stt_topic?.toLowerCase().includes('humidity'));

  return {
    temperature: readNumber(temperatureTopic?.status),
    humidity: readNumber(humidityTopic?.status),
    sensor,
  };
}

export function displayRoomName(name?: string): string {
  const roomName = name?.trim();
  if (!roomName) return 'Phòng';

  const knownNames: Record<string, string> = {
    'show room': 'Phòng mẫu',
    lobby: 'Sảnh',
  };
  const translatedName = knownNames[roomName.toLocaleLowerCase()];
  if (translatedName) return translatedName;

  const roomNumber = roomName.match(/^room(\s+.*)$/i);
  return roomNumber ? `Phòng${roomNumber[1]}` : roomName;
}
