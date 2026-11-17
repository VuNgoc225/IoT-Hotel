import axios from 'axios'
import { trackPromise } from 'react-promise-tracker';

const BACK_END_URL = process.env.REACT_APP_BACKEND_URL || `http://${window.location.hostname}:8000`;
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
    fetchDevices: async (equipment_info_id) => {
        const res = await axios.get(`${BACK_END_URL}/api/device-in-room/${equipment_info_id}`,);
        return res.data;
    },
    fetchActivityEvents: async (limit = 100) => {
        const res = await axios.get(`${BACK_END_URL}/api/activity-events`, { params: { limit } });
        return res.data;
    },
    fetchSystemSettings: async () => {
        const res = await axios.get(`${BACK_END_URL}/api/system-settings`);
        return res.data;
    },
    saveSystemSettings: async (settings) => {
        const res = await axios.put(`${BACK_END_URL}/api/system-settings`, settings);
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
