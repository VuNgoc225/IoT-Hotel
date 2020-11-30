<?php

namespace App\Exceptions;

use App\Exceptions\BaseException;

class UnauthorizedException extends BaseException
{
    const DEFAULT_MESSAGE = 'exceptions.UnauthorizedException';
}
