import axios from 'axios'

const BACK_END_URL = process.env.REACT_APP_BACKEND_URL;
const EQUIPMENT_INFO_ID = 'equipment_info_id'

export const Api = {
    fetchDevices: async () => {
        let equipment_info_id = localStorage.getItem(EQUIPMENT_INFO_ID) || 1;
        const res = await axios.get(`${BACK_END_URL}/api/devices?equipment_info_id=${equipment_info_id}`,);
        return res.data;
    }
}

// module.exports = {
//     fetchDevices: async () => {
//         let equipment_info_id = localStorage.getItem(EQUIPMENT_INFO_ID) || 1;
//         const res = await axios.get(`${BACK_END_URL}/api/devices?equipment_info_id=${equipment_info_id}`,);
//         return res.data;
//     }
// }