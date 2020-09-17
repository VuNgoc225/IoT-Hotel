@extends('layouts/app')
@section('content')
    <h1>Rooms Equipment</h1>
    <div class="row" style="padding-bottom: 20px; padding-top: 20px">
        <div class="col col-md-3" style="display: flex; align-items: center">
            <div>
                <label for="equipment_info_id">Room Code</label>
                <select name="equipment_info_id" id="equipment_info_id">
                    <option value="1">1.1</option>
                    <option value="2">1.2</option>
                </select>
            </div>
            <div style="margin-left: 20px">
                <button class="btn btn-warning" id="btn-filter" onclick= saveFilterToLocalStorage()>Select Room</button>
            </div>
        </div>
    </div>
    <div style="display: flex; justify-content: right">
        <div id="operator_code" style="padding-right: 40px"></div>
        <div id="branch_code"  style="padding-right: 40px"></div>
        <div id="facility_code"  style="padding-right: 40px"></div>
        <div id="equipment_code"></div>
    </div>
    <table class="table">
        <thead>
        <tr>
            <th scope="col">Device id</th>
            <th scope="col">Name</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
        </tr>
        </thead>
        <tbody id="table-body">

        </tbody>
    </table>
    <script>
        $(document).ready(function (){
            localStorage = window.localStorage;
            let i = 0;
            setInterval(function (){
                console.log("loading data...");
                let equipment_info_id = localStorage.getItem('equipment_info_id')
                i++;
                $.ajax({
                    url: "/api/devices?idx=" + i,
                    method: 'get',
                    data:{
                        equipment_info_id:equipment_info_id
                    }
                }).done(function(data) {
                    // console.log(typeof data);
                    let replace_html = "";
                    let devices = data.devices;
                    let roomInfo = data.roomInfo;
                    if (roomInfo.length > 0){
                        roomInfo.forEach(roomInfo => {
                            $('#operator_code').text(roomInfo.operator_code)
                            $('#branch_code').text(roomInfo.branch_code)
                            $('#facility_code').text(roomInfo.facility_code)
                            $('#equipment_code').text(roomInfo.equipment_code)
                        })
                    }
                    if(devices.length > 0){
                        devices.forEach(device => {
                            replace_html += '<tr>\n' +
                                '            <td>'+ device.id + '</td>\n' +
                                '            <td>'+ device.name + '</td>\n' +
                                '            <td>'+ device.status + '</td>\n' +
                                '            <td> <button class="btn-toggle" data-topic='+ device.cmd_topic +" data-status="+ device.status +"> Toggle</button></td>\n" +
                                '        </tr>'
                        })
                        $('tbody#table-body').html(replace_html);
                    }
                });
            }, 2000);

            $(document).on('click', '.btn-toggle', function (){
                let topic = $(this).data('topic');
                let status = $(this).data('status');
                console.log("topic", topic, "status", status);
                $.ajax({
                    url: "/api/devices/toggle_light",
                    method: 'post',
                    data: {
                        topic,
                        status,
                    }
                }).done(function(data) {
                    console.log("toggle data", data);
                });
            })
        })

        const saveFilterToLocalStorage = () =>{
            localStorage.setItem('equipment_info_id', $('#equipment_info_id').val());
        }
    </script>
@endsection
