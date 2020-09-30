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
                            let id = device.id;
                            let device_id = "device-" + device.id;
                            let device_status_id = "device-status-" + device.id;
                            let device_status = null;
                            let device_toggle_id = "device-toggle-" + device.id;
                            let device_set_id = "device-set-" + device.id;
                            let device_type = device.type ? device.type : '';
                            let active_class = '';
                            let topics = device.topics ? device.topics : [];
                            let actions_html = '';

                            if(device_type === 'light'){
                                let topic = topics[0];
                                device_status = topic.status;
                                $('#' + device_status_id).html(device_status);
                                $('#' + device_toggle_id).data('status', device_status);
                                $('#' + device_toggle_id).attr('data-status', device_status);
                                if(device_status === '1'){
                                    $('#' + device_toggle_id).removeClass('btn-danger');
                                    $('#' + device_toggle_id).addClass('btn-success');
                                }else{
                                    $('#' + device_toggle_id).addClass('btn-danger');
                                    $('#' + device_toggle_id).removeClass('btn-success');
                                }

                                actions_html += '<button class="btn btn-toggle '+ active_class +' " id="' + device_id + '"data-id='+ id + ' data-topic='+ topic.cmd_topic +" data-status="+ device_status + '>Toggle</button>';
                            }else if(device_type === 'bright_light'){
                                topics.forEach(topic => {
                                    if(topic.type === 'boolean'){
                                        device_status = topic.status;
                                        let device_form_control_class = 'device-form-control-' + id;
                                        $('#' + device_status_id).html(device_status);
                                        $('#' + device_toggle_id).data('status', device_status);
                                        $('#' + device_toggle_id).attr('data-status', device_status);
                                        if(device_status === '1'){
                                            $('#' + device_toggle_id).removeClass('btn-danger');
                                            $('#' + device_toggle_id).addClass('btn-success');
                                            $('.'+ device_form_control_class).attr('disabled', false);
                                        }else{
                                            $('#' + device_toggle_id).addClass('btn-danger');
                                            $('#' + device_toggle_id).removeClass('btn-success');
                                            $('.'+ device_form_control_class).attr('disabled', true);
                                        }
                                    }else if(topic.type === 'integer_100'){
                                        integer_100_status = topic.status;
                                        let device_integer_100_span_id = 'device-integer_100-span-' + id;
                                        $('#' + device_integer_100_span_id).html(integer_100_status);
                                    }

                                })
                            }else if(device_type === 'rgb_light'){
                                device_status = topics.find(topic => topic.type == 'boolean' && topic.status === "1");
                                device_status = device_status ? '1' : '0';
                                active_class = 'btn-danger';
                                let isDisabled = 'disabled';
                                if(device_status === '1'){
                                    $('#' + device_toggle_id).removeClass('btn-danger');
                                    $('#' + device_toggle_id).addClass('btn-success');
                                }else{
                                    $('#' + device_toggle_id).addClass('btn-danger');
                                    $('#' + device_toggle_id).removeClass('btn-success');
                                }

                                topics.forEach(topic => {
                                    let topic_value = topic.status;
                                    let device_integer_rgb_span_id = 'undefined';
                                    if(topic.type === 'boolean'){
                                        device_status = topic.status;
                                        let device_form_control_class = 'device-form-control-' + 9;
                                        $('#' + device_status_id).html(device_status);
                                        $('#' + device_toggle_id).data('status', device_status);
                                        $('#' + device_toggle_id).attr('data-status', device_status);
                                        if(device_status === '1'){
                                            $('#' + device_toggle_id).removeClass('btn-danger');
                                            $('#' + device_toggle_id).addClass('btn-success');
                                            $('.'+ device_form_control_class).attr('disabled', false);
                                        }else{
                                            $('#' + device_toggle_id).addClass('btn-danger');
                                            $('#' + device_toggle_id).removeClass('btn-success');
                                            $('.'+ device_form_control_class).attr('disabled', true);
                                        }
                                    }else if(topic.type === 'integer_red'){
                                        device_integer_rgb_span_id = 'device-integer_red-span-' + id;
                                    }else if(topic.type === 'integer_green'){
                                        device_integer_rgb_span_id = 'device-integer_green-span-' + id;
                                    }else if(topic.type === 'integer_blue'){
                                        device_integer_rgb_span_id = 'device-integer_blue-span-' + id;

                                    }
                                    $('#' + device_integer_rgb_span_id).html(topic_value);
                                })
                            }


                        });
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
            $(document).on('click', '.btn-toggle-rgb', function (){
                let topics = $(this).data('topics');
                let status = $(this).data('status');

                $.ajax({
                    url: "/api/devices/toggle_light",
                    method: 'post',
                    data: {
                        topics,
                        status,
                        topic_type: 'toggle_rgb'
                    }
                }).done(function(data) {
                    console.log("toggle data", data);
                });
            })
            $(document).on('click', '.btn-integer_100', function (){
                let id = $(this).data('id');
                let topic = $(this).data('topic');
                let status = $('#device-integer_100-input-' + id).val();

                $.ajax({
                    url: "/api/devices/toggle_light",
                    method: 'post',
                    data: {
                        topic,
                        status,
                        topic_type: 'integer_100'
                    }
                }).done(function(data) {
                    console.log("toggle data", data);
                });
            })
            $(document).on('click', '.btn-set-rgb', function (){
                let id = $(this).data('id');
                let topic = $(this).data('topic');
                let red = $('#device-integer_red-' + id).val();
                let red_topic = $('#device-integer_red-' + id).data('topic');

                let green = $('#device-integer_green-' + id).val();
                let green_topic = $('#device-integer_green-' + id).data('topic');

                let blue = $('#device-integer_blue-' + id).val();
                let blue_topic = $('#device-integer_blue-' + id).data('topic');

                $.ajax({
                    url: "/api/devices/toggle_light",
                    method: 'post',
                    data: {
                        "topics": [
                            {
                                "topic": red_topic,
                                "value": red,
                            },
                            {
                                "topic":green_topic,
                                "value":  green
                            },
                            {
                                "topic": blue_topic,
                                "value": blue
                            }
                        ],
                        topic_type: 'rgb'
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
                        let id = device.id;
                        let device_id = "device-" + device.id;
                        let device_status_id = "device-status-" + device.id;
                        let device_status = null;
                        let device_toggle_id = "device-toggle-" + device.id;
                        let device_type = device.type ? device.type : '';
                        let active_class = '';
                        let topics = device.topics ? device.topics : [];
                        let actions_html = '';

                        if(device_type === 'light'){
                            let topic = topics[0];
                            device_status = topic.status;
                            active_class = device_status === '1' ? 'btn-success' : 'btn-danger';
                            actions_html += '<button class="btn btn-toggle '+ active_class +' " id="' + device_toggle_id + '"data-id='+ id + ' data-topic='+ topic.cmd_topic +" data-status="+ device_status + '>Toggle</button>';
                        }else if(device_type === 'bright_light'){
                            actions_html += '<div class="form-inline">';
                            topics.forEach(topic => {
                                if(topic.type === 'boolean'){
                                    device_status = topic.status;
                                    active_class = device_status === '1' ? 'btn-success' : 'btn-danger';
                                    actions_html += '<button class="btn mr-1 btn-toggle '+ active_class +' " id="' + device_toggle_id + '"data-id='+ id + ' data-topic='+ topic.cmd_topic +" data-status="+ device_status + '>Toggle</button>';
                                }else if(topic.type === 'integer_100'){
                                    let device_form_control_class = 'device-form-control-' + device.id;
                                    integer_100_status = topic.status;
                                    active_class = 'btn-success';
                                    let isDisabled = 'disabled';
                                    if(device_status === "1"){
                                        active_class = 'btn-success';
                                        isDisabled = '';
                                    }

                                    actions_html += '<div class="form-group">'+
                                            '<lable class=" mr-1">Bright: <span id="device-integer_100-span-'+ id +'" class="font-weight-bold">'+ integer_100_status +'</span></lable>'+
                                            '<input value="'+ integer_100_status +'" class="form-control '+ device_form_control_class +'" id="device-integer_100-input-'+ id +'"'+ isDisabled +' type="number" min="0" max="100" />' +
                                            '<button class="btn btn-primary  ml-1 btn-integer_100  '+ device_form_control_class +'" id="' + device_id + '"data-id='+ id + '  data-topic='+ topic.cmd_topic +" data-status="+ device_status  +' ' + isDisabled +'>Set</button>';
                                        '</div>'
                                }

                            })
                            actions_html += '</div>';
                        }else if(device_type === 'rgb_light'){
                            actions_html += '<div class="form-inline">';
                            device_rgb_onoff_topics = topics.filter(topic => topic.type === 'boolean').map(topic => topic.cmd_topic);
                            console.log("device_rgb_onoff_topics", device_rgb_onoff_topics);
                            device_status = topics.find(topic => topic.type == 'boolean' && topic.status === "1");
                            device_status = device_status ? '1' : '0';
                            active_class = 'btn-danger';
                            let isDisabled = 'disabled';
                            if(device_status === '1'){
                                active_class = 'btn-success';
                                isDisabled = '';
                            }

                            actions_html += '<button class="btn btn-toggle-rgb mr-1 btn-danger '+
                                                active_class +' " id="' + device_toggle_id +
                                                '"data-id='+ id + ' data-topic='+ "topic.cmd_topic" +
                                                " data-status="+ device_status + ' data-topics="'+ device_rgb_onoff_topics + '" >Toggle</button>';
                            device_status = 0;
                            topics.forEach(topic => {
                                if(topic.type === 'boolean'){
                                    if(topic.status == 1){
                                        device_status = 1;
                                    }
                                }else if(topic.type === 'integer_red'){
                                    integer_red = topic.status;
                                    active_class = device_status === '1' ? 'btn-success' : 'btn-danger';
                                    actions_html += '<br>'+
                                        '<div class="form-group">'+
                                            '<label class="mr-1  ml-1">Red: <span id="device-integer_red-span-'+ id +'" class="font-weight-bold">'+ integer_red +'</span></label>' +
                                            '<input value="'+ integer_red +'"data-topic='+ topic.cmd_topic +'  class="form-control" id="device-integer_red-'+ id +'"'+ isDisabled +' type="number" min="0" max="255"/>'
                                        + '</div>'
                                }else if(topic.type === 'integer_green'){
                                    integer_green = topic.status;
                                    active_class = device_status === '1' ? 'btn-success' : 'btn-danger';
                                    actions_html +=
                                        '<div class="form-group">'+
                                            '<label class="mr-1 ml-1">Green: <span id="device-integer_blue-span-'+ id +'" class="font-weight-bold">'+ integer_green +'</span></label>' +
                                            '<input value="'+ integer_green +'"data-topic='+ topic.cmd_topic +'  class="form-control" id="device-integer_green-'+ id +'"'+ isDisabled +' type="number" min="0" max="255"/>'
                                        + '</div>'
                                }else if(topic.type === 'integer_blue'){
                                    integer_blue = topic.status;
                                    active_class = device_status === '1' ? 'btn-success' : 'btn-danger';
                                    actions_html +=
                                        '<div class="form-group">'+
                                            '<label class="mr-1  ml-1">Blue: <span id="device-integer_blue-span-'+ id +'" class="font-weight-bold">'+ integer_blue +'</span></label>' +
                                            '<input value="'+ integer_blue +'"data-topic='+ topic.cmd_topic +' class="form-control" id="device-integer_blue-'+ id +'"'+ isDisabled +' type="number" min="0" max="255"/>'
                                        + '</div>'
                                }
                            })
                            actions_html += '<button class="btn ml-1 btn-primary btn-set-rgb" id="' + device_id + '" data-id='+ id + '  data-topic=""' + isDisabled + ' >Set</button>';
                            actions_html += '</div>';
                        }

                        replace_html += '<tr id="'+ device_id +'">\n' +
                            '            <td>'+ device_id + '</td>\n' +
                            '            <td>'+ device.name + '</td>\n' +
                            '            <td><span id="'+ device_status_id +'">'+ device_status + '</span></td>\n' +
                            '            <td>'+ actions_html +'</td>\n' +
                            '        </tr>'
                    })
                    $('tbody#table-body').html(replace_html);
                }
            });
        }
    </script>
@endsection
