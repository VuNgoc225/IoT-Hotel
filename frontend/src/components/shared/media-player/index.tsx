import React, { useContext, useEffect, useState } from 'react';
import { MediaContext } from '../../../context/media-context';
import { DragBar } from '../drag-bar';
import { DragTimeBar } from '../timer-bar';

import './index.scss';

export function MediaPlayer(props): JSX.Element {
    // Get context data
    const mediaContext = useContext(MediaContext) as any

    return (
        <h1></h1>
    );
}