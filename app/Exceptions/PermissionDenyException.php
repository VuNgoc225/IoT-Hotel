<?php

namespace App\Exceptions;

use App\Exceptions\BaseException;

class PermissionDenyException extends BaseException
{
    const DEFAULT_MESSAGE = 'exceptions.PermissionDenyException';
}
