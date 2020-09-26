@extends('layouts/app')
@section('content')
    <h1>Rooms Equipment</h1>
    <div class="form-inline">
        <div class="form-group mx-sm-3 mb-2">
            <label for="inputPassword2" class="sr-only">Room Code</label>
            <select name="equipment_info_id" id="equipment_info_id" class="form-control">
                <option value="1">1.1</option>
                <option value="2">1.2</option>
                <option value="3">1.3</option>
            </select>
        </div>
        <button id="btn-filter" class="btn btn-primary mb-2" onclick= saveFilterToLocalStorage()>
            Select Room
        </button>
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
            <tr><td>Loading...</td></tr>
        </tbody>
    </table>
    <script>
        function request(){
            console.log("loading data...");
            let equipment_info_id = localStorage.getItem('equipment_info_id');
            if(!window.running){
                window.running = true;
                $.ajax({
                    url: "/api/devices",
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
                            let device_id = "device-" + device.id;
                            let device_status_id = "device-status-" + device.id;
                            let device_toggle_id = "device-toggle-" + device.id;
                            let device_status = device.status;

                            $('#' + device_status_id).html(device_status);
                            $('#' + device_toggle_id).data('status', device_status);
                            $('#' + device_toggle_id).attr('data-status', device_status);
                            if(device_status == 1){
                                $('#' + device_toggle_id).removeClass('btn-danger');
                                $('#' + device_toggle_id).addClass('btn-success');
                            }else{
                                $('#' + device_toggle_id).addClass('btn-danger');
                                $('#' + device_toggle_id).removeClass('btn-success');
                            }
                        })
                    }

                    window.running = false;
                    window.interval = setTimeout(request, 1000);
                });
            }
        };

        $(document).ready(function (){
            localStorage = window.localStorage;
            getInfo();
            // clearInterval(window.interval);
            request();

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
            getInfo();
        }

        function getInfo(){
            console.log("loading data...");
            let equipment_info_id = localStorage.getItem('equipment_info_id');
            $.ajax({
                url: "/api/devices",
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
                        let device_id = "device-" + device.id;
                        let device_status_id = "device-status-" + device.id;
                        let device_toggle_id = "device-toggle-" + device.id;
                        let active_class = device.status == 1 ? 'btn-success' : 'btn-danger';

                        replace_html += '<tr id="'+ device_id +'">\n' +
                            '            <td>'+ device_id + '</td>\n' +
                            '            <td>'+ device.name + '</td>\n' +
                            '            <td><span id="'+ device_status_id +'">'+ device.status + '</span></td>\n' +
                            '            <td> <button  class="btn btn-toggle '+ active_class +'"  id="'+ device_toggle_id +'" data-topic='+ device.cmd_topic +" data-status="+ device.status +"> Toggle</button></td>\n" +
                            '        </tr>'
                    })
                    $('tbody#table-body').html(replace_html);
                }
            });
        }
    </script>
@endsection
