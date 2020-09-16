@extends('layouts/app')
@section('content')
    <h1>Room 1</h1>
    <table class="table">
        <thead>
        <tr>
            <th scope="col">Device id</th>
            <th scope="col">Name</th>
            <th scope="col">Status</th>
        </tr>
        </thead>
        <tbody id="table-body">

        </tbody>
    </table>
    <script>
        $(document).ready(function (){
            let i = 0;
            setInterval(function (){
                console.log("loading data...");
                i++;
                $.ajax({
                    url: "/api/devices?idx=" + i,
                    method: 'get',
                }).done(function(data) {
                    // console.log(typeof data);
                    let replace_html = "";
                    if(data.length > 0){
                        data.forEach(device => {
                            replace_html += '<tr>\n' +
                                '            <td>'+ device.id + '</td>\n' +
                                '            <td>'+ device.name + '</td>\n' +
                                '            <td>'+ device.status + '</td>\n' +
                                '        </tr>'
                        })
                        $('tbody#table-body').html(replace_html);
                    }
                });
            }, 2000);
        })
    </script>
@endsection
