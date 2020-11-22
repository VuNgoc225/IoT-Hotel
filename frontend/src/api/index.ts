import axios from 'axios'

const BACK_END_URL = process.env.REACT_APP_BACKEND_URL;
const EQUIPMENT_INFO_ID = 'equipment_info_id'

interface CMD{
    topic: string | undefined,
    status: string,
    topics?: Array<{topic: string | undefined, value: string | undefined}> | string,
    topic_type: string | undefined
}

const token = localStorage.getItem('token');
axios.defaults.headers.common['Authorization'] = `Bearer ${token}`

export const Api = {
    fetchRooms: async () => {
        const res = await axios.get(`${BACK_END_URL}/api/users/rooms`,);
        return res.data;
    },
    fetchDevices: async () => {
        let equipment_info_id = localStorage.getItem(EQUIPMENT_INFO_ID);
        const res = await axios.get(`${BACK_END_URL}/api/devices?equipment_info_id=${equipment_info_id}`,);
        return res.data;
    },
    execute: (cmd: CMD) => {
        console.log(`ExecuteScenario`, cmd.topic, cmd.status, cmd.topics);
        axios.post(`${BACK_END_URL}/api/devices/command`,{
            topic: cmd.topic,
            status: cmd.status,
            topics: cmd.topics,
            topic_type: cmd.topic_type
        });
    },
}