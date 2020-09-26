import React from 'react'
import { useSelector } from 'react-redux'
import { selectDevices } from './homeSlice'


export function Home(){
    const devices = useSelector(selectDevices);
    
    const listDeviceRendered = devices.map(device => (
        <tr key={device.id}>
            <td className="border-b-2 px-4 py-2">{device.id}</td>
            <td className="border-b-2 px-4 py-2">{device.name}</td>
            <td className="border-b-2 px-4 py-2">{device.name}</td>
            <td className="border-b-2 px-4 py-2">{device.name}</td>
        </tr>
    ));

    return(
        <div className="container mx-auto">
            <h1 className="my-2 font-bold text-xl">Devices</h1>
            <table className="table-auto w-full">
                <thead>
                    <tr>
                        <th className="text-left border-b-2 px-4 py-2">Id</th>
                        <th className="text-left border-b-2 px-4 py-2">Device name</th>
                        <th className="text-left border-b-2 px-4 py-2">Status</th>
                        <th className="text-left border-b-2 px-4 py-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {listDeviceRendered}
                </tbody>
            </table>
        </div>
    );
}