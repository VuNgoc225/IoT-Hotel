import axios from 'axios'

const BACK_END_URL = process.env.REACT_APP_BACKEND_URL;
const EQUIPMENT_INFO_ID = 'equipment_info_id'

interface CMD{
    topic: string | undefined,
    status: string,
    topics?: Array<{topic: string | undefined, value: string | undefined}> | string,
    topic_type: string | undefined
}

export const Api = {
    fetchDevices: async () => {
        let equipment_info_id = localStorage.getItem(EQUIPMENT_INFO_ID) || 1;
        const res = await axios.get(`${BACK_END_URL}/api/devices?equipment_info_id=${equipment_info_id}`,);
        return res.data;
    },
    toggleLight: (cmd: CMD) => {
        console.log(`Toogle light`, cmd.topic, cmd.status);
        axios.post(`${BACK_END_URL}/api/devices/toggle_light`,{
            topic: cmd.topic,
            status: cmd.status,
            topics: cmd.topics,
            topic_type: cmd.topic_type
        });
    },
    fetchScenarios: async () => {
        let equipment_info_id = localStorage.getItem(EQUIPMENT_INFO_ID) || 1;
        const res = await axios.get(`${BACK_END_URL}/api/scenarios?equipment_info_id=${equipment_info_id}`,);
        return res.data;
    }
}