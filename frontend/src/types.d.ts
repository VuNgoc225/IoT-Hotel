type IRoom = {
    id: number,
    name: string,
}

type IDevice = {
    id: number,
    name: string,
    type: string,
    equipment_info_id: number,
    tag_name: string,
    last_seen?: string | null,
    created_at: string,
    updated_at: string,
    topics: Array<DeviceTopic>,
    data: any,
 }

 type IDeviceTopic = {
    stt_topic: string,
    cmd_topic: string,
    type: string,
    status: string | null,
    device_id: number,
}

interface IDeviceTopicOnOff{
    status: boolean,
    cmd_topic: string,
}

type ICmd = {
    topic: string | undefined,
    status: string,
    topics?: Array<{topic: string | undefined, value: string | undefined}> | string,
    topic_type: string | undefined
}

type IActionType = {
    type: string,
    payload: any
}

type Hsl = {
    hue: number,
    saturation?: number,
    luminosity?: number,
}

type IScenario = {
    id?: number,
    name: string,
    stt_topic: string,
    cmd_topic: string,
    color: string,
    icon: string,
    group: string,
    priority: number | null
}
