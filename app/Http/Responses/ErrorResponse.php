<?php

namespace App\Http\Responses;

use Exception;

class ErrorResponse
{
    protected $exception;
    public $httpCode;

    public function __construct(Exception $exception)
    {
        $this->exception = $exception;
        $this->httpCode = 500;
    }

    public function toResponse()
    {
        switch (true) {

            default:
                $this->httpCode = 500;
                if(env('APP_DEBUG') == TRUE){
                    return [
                        'success' => false,
                        'error' => [
                            'id' => (string)$this->exception->getCode(),
                            'message' => $this->exception->getMessage(),
                            'details' => [],
                            // 'data' => null,
                            'exception' => get_class($this->exception),
                            'file' => $this->exception->getFile(),
                            'line' => $this->exception->getLine(),
                            'trace' => $this->exception->getTrace(),
                        ]
                    ];
                }

                return [
                    'success' => false,
                    'error' => [
                        'id' => (string)$this->exception->getCode(),
                        'message' => 'An unknown error has occurred.',
                        'details' => [],
                        // 'data' => null,
                    ]
                ];
        }

    }

}
