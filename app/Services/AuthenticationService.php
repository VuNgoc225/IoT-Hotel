<?php

namespace App\Services;

use GuzzleHttp\Client;

use Illuminate\Support\Facades\Log;
use App\Exceptions\UnauthorizedException;
use GuzzleHttp\Exception\ClientException;
use GuzzleHttp\Exception\ServerException;

class AuthenticationService
{
  public $exchange;
  private $client;
  private $hostUrl;

  public function __construct()
  {
    $this->hostUrl = env('PMS_HOST_URL');
    $this->client = new Client([
      'timeout'  => 30.0,
      'verify' => false
    ]);
  }

  function getEquipmentInfors($accessToken)
  {
    if (env('LOCAL_MODE')) {
      return (object)[
        'rooms' => [
          [
            'id' => 18,
            'name' => "Show room",
          ],
          [
            'id' => 19,
            'name' => "PGD",
          ],
          [
            'id' => 20,
            'name' => "PGD 2",
          ],
          [
            'id' => 22,
            'name' => "Vali",
          ],
        ],
        'is_admin' => true,
      ];
    }

    try {
      // Login http://airhub.info/
      $headers = [
        'Accept'        => 'application/json',
        'Authorization' => 'Bearer ' . $accessToken,
      ];

      $url = "{$this->hostUrl}/api/v1/rooms?operator_code=the_mansion&branch_code=the_mansion&facility_code=hotel";

      $response = $this->client->request('GET', $url, [
        'headers' => $headers,
      ]);
      Log::info($response->getStatusCode());

      $content = json_decode($response->getBody()->getContents());
      return $this->handle($content);
    } catch (ClientException $e) {
      if ($e->getCode() == 400) {
        throw new UnauthorizedException;
      }

      Log::error('PMS Api returned an error: ' . $e->getMessage());
      throw new \Exception('Client error');
    } catch (ServerException $e) {
      Log::error('PMS Api returned an server error: ' . $e->getMessage());
      throw new \Exception('Server error');
    }
  }

  function login($username, $password)
  {
    try {
      // Login http://airhub.info/
      $headers = [
        'Accept'        => 'application/json',
      ];

      $url = "{$this->hostUrl}/api/auth/customer_login";

      $response = $this->client->request('POST', $url, [
        'headers' => $headers,
        'form_params'   => [
          'username' => $username,
          'password' => $password,
        ]
      ]);
      Log::info($response->getStatusCode());

      $content = json_decode($response->getBody()->getContents());
      return $this->handleLogin($content);
    } catch (ClientException $e) {
      if ($e->getCode() == 400) {
        throw new \Exception('Unauthorized');
      }

      Log::error('PMS Api returned an error: ' . $e->getMessage());
      throw new \Exception('Client error');
    } catch (ServerException $e) {
      Log::error('PMS Api returned an server error: ' . $e->getMessage());
      throw new \Exception('Server error');
    }
  }

  private function handle($content)
  {
    Log::info(print_r($content, true));

    $rooms = [];
    foreach ($content->items as $room) {
      $rooms[] = [
        'id' => $room->id,
        'name' => $room->name ?? $room->id,
        'type' => $room->type
      ];
    }
    // $is_admin = $content->data->username == "du.vu";

    return (object)[
      'rooms' => $rooms,
      'is_admin' => true,
    ];
  }

  private function handleLogin($content)
  {
    Log::info(print_r($content, true));
    return $content->access_token;
  }
}
