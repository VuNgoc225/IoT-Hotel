<?php

namespace App\Exceptions;

use Exception;
use App\Http\Responses\ErrorResponse;

class BaseException extends Exception
{
    protected $data;
    protected $code;
    private $codes = [
        'UnauthorizedException' => '1001',
        'PermissionDenyException' => '1002',
    ];
    const DEFAULT_MESSAGE = 'exceptions.BaseException';
    const DEFAULT_CODE = '1000';

    public function __construct(string $message = null, $data = NULL, Exception $previous = NULL)
    {
        $this->code = $this->getCodeFromClass();
        $message = $message?$message:$this->i18nMessage();
        $this->data = $data;
        parent::__construct($message, $this->code, $previous);
    }

    public function getData()
    {
        return $this->data;
    }

    public function setData($data)
    {
        $this->data = $data;
    }

    public function toResponse()
    {
        return (new ErrorResponse($this))->toResponse();
    }

    public function i18nMessage()
    {
        return trans(static::DEFAULT_MESSAGE);
    }

    protected function getCodeFromClass(){
        $className = (new \ReflectionClass($this))->getShortName();

        if (array_key_exists($className, $this->codes)) {
            return $this->codes[$className];
        }

        return $this::DEFAULT_CODE;
    }
}
