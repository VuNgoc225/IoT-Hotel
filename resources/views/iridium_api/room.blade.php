@extends('layouts.app')
@section('content')
    <div class="d-flex justify-content-between">
        Iridium api http
        <div>
            <button id="btn-get-info">Get devices info</button>
            <button id="btn-login">Login</button>
        </div>
    </div>
    <div class="d-flex">
        <div class="form-group mx-sm-3 mb-2">
            <label for="inputPassword2" class="sr-only">Room Code</label>
            <select name="equipment_info_id" id="equipment_info_id" class="form-control">
                <option value="1">1.1</option>
                <option value="2">1.2</option>
            </select>
        </div>
        <button id="btn-filter" class="btn btn-primary mb-2" onclick= saveFilterToLocalStorage()>
            Select Room
        </button>
    </div>
    <div class="d-flex">
        <div id="operator_code"></div>
        <div id="branch_code" class="mr-3 ml-3"></div>
        <div id="facility_code" class="mr-3 ml-3"></div>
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

        function request(){
            console.log("loading...")
            let equipment_info_id = localStorage.getItem('equipment_info_id');
            if(!window.running) {
                window.running = true;
                $.ajax({
                    url: '/iridium_api/get_all_lights?ir_session_id=' + ir_session_id + '&equipment_info_id='+equipment_info_id,
                    method: 'get',
                })
                .then(data => {
                    let devices = data.devices;
                    let roomInfo = data.roomInfo;
                    if(roomInfo.length > 0) {
                        roomInfo.forEach(roomInfo => {
                            $('#operator_code').text(roomInfo.operator_code)
                            $('#branch_code').text(roomInfo.branch_code)
                            $('#facility_code').text(roomInfo.facility_code)
                            $('#equipment_code').text(roomInfo.equipment_code)
                        })
                    }
                    if(devices.length > 0){
                        devices.forEach(device => {
                            let device_status_id = "device-status-" + device.id;
                            let device_status = device.status == '1.000000' ? 1 : 0;
                            $('#' + device_status_id).html(device_status);
                            if(device_status){
                                $('#' + device_status_id).removeClass('badge-secondary');
                                $('#' + device_status_id).addClass('badge-primary');
                            }else{
                                $('#' + device_status_id).removeClass('badge-primary');
                                $('#' + device_status_id).addClass('badge-secondary');
                            }
                        });
                    }
                }).done(res => {
                    window.running = false;
                    setTimeout(request, 1000);
                });
            }
        };


        $(document).ready(function (){
            request();

            let ir_session_id = window.localStorage.getItem('ir-session-id');
            if(ir_session_id != null){
                getInfo();
            }

            $('#btn-login').click(function (){
                $.ajax({
                    url: '/iridium_api',
                })
                    .then(data => {
                        console.log("ir-session-id", data);
                        window.localStorage.setItem('ir-session-id', data);
                    })
                    .catch(err => {
                        console.log(err);
                })
            });
            $('#btn-get-info').click(function (){
                getInfo();
            });
            $(document).on('click', '.btn-set-light', function (){
                let ir_session_id = window.localStorage.getItem('ir-session-id');
                if(ir_session_id == null){
                    alert("Please login to get data");
                    return;
                }
                let name = $(this).data('name');
                let value = $(this).data('value');
                $.ajax({
                    url: `/iridium_api/set_light?ir_session_id=${ir_session_id}&name=${name}&value=${value}`,
                })
                    .then(data => {
                        let res = JSON.parse(data);
                        console.log("Set light", JSON.parse(data));
                    })
                    .catch(err => {
                        console.log(err);
                    })
            })

        });
        const saveFilterToLocalStorage = () =>{
            localStorage.setItem('equipment_info_id', $('#equipment_info_id').val());
            getInfo();
        }
        function getInfo(){
            let ir_session_id = window.localStorage.getItem('ir-session-id');
            let equipment_info_id = localStorage.getItem('equipment_info_id') ;
            equipment_info_id = equipment_info_id ? equipment_info_id : 1;

            if(ir_session_id == null){
                alert("Please login to get data");
                return;
            }
            $.ajax({
                url: '/iridium_api/get_all_lights',
                method: 'get',
                data: {
                    'ir_session_id': ir_session_id,
                    'equipment_info_id': equipment_info_id,
                },
            })
            .then(data => {
                let devices = data.devices;
                let roomInfo = data.roomInfo;
                if(roomInfo.length > 0) {
                    roomInfo.forEach(roomInfo => {
                        $('#operator_code').text(roomInfo.operator_code)
                        $('#branch_code').text(roomInfo.branch_code)
                        $('#facility_code').text(roomInfo.facility_code)
                        $('#equipment_code').text(roomInfo.equipment_code)
                    })
                }
                if(devices.length > 0){
                    let replace_html = "";
                    devices.forEach(device => {
                        let device_tag_name =  device.tag_name;
                        let device_status_id = "device-status-" + device.id;
                        let device_status = device.status == '1.000000' ? 1 : 0;
                        let device_status_class = device_status ? 'badge-primary' : 'badge-secondary';
                        replace_html += '<tr>\n' +
                            '            <td>'+ device.id + '</td>\n' +
                            '            <td>'+ device.name + '</td>\n' +
                            '            <td><span class="badge badge-pill '+ device_status_class +'" id="'+ device_status_id +'">'+ device_status + '</span></td>\n' +
                            '            <td> '+
                            '                <button class="btn btn-outline-secondary btn-sm btn-set-light" data-name="'+ device_tag_name + '" data-value=0> Off</button>'+
                            '                <button class="btn btn-primary btn-sm btn-set-light" data-name="'+ device_tag_name + '" data-value=1> On</button>' +
                            '             </td>\n' +
                            '        </tr>'
                    })
                    $('tbody#table-body').html(replace_html);
                }
            })
            .catch(err => {
                console.log(err);
            });
        }
    </script>
@endsection
