@extends('layouts.app')
@section('content')
    <div class="d-flex justify-content-between">
        Iridium api http
        <div>
            <button id="btn-get-info">Get devices info</button>
            <button id="btn-login">Login</button>
        </div>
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

            function getInfo(){
                let ir_session_id = window.localStorage.getItem('ir-session-id');
                if(ir_session_id == null){
                    alert("Please login to get data");
                    return;
                }
                $.ajax({
                    url: '/iridium_api/get_all_lights?ir_session_id='+ir_session_id,
                })
                    .then(data => {
                        let res = JSON.parse(data);
                        let channels = res.channels;

                        let replace_html = "";
                        channels.forEach(device => {
                            let device_name =  device[1];
                            replace_html += '<tr>\n' +
                                '            <td>'+ device[0] + '</td>\n' +
                                '            <td>'+ device[1] + '</td>\n' +
                                '            <td>'+ device[2] + '</td>\n' +
                                '            <td> <button class="btn-set-light" data-name="'+ device_name + '" data-value=0> SET 0</button></td>\n' +
                                `            <td> <button class="btn-set-light" data-name="`+ device_name + `" data-value=1> SET 1</button></td>\n` +
                                '        </tr>'
                        })
                        $('tbody#table-body').html(replace_html);

                        console.log("Get list light", JSON.parse(data));
                    })
                    .catch(err => {
                        console.log(err);
                    })
            }
        });
    </script>
@endsection
