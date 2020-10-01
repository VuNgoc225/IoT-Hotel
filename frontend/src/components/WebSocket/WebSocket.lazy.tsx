import React, { lazy, Suspense } from 'react';

const LazyWebSocket = lazy(() => import('./WebSocket'));

const WebSocket = (props: JSX.IntrinsicAttributes & { children?: React.ReactNode; }) => (
  <Suspense fallback={null}>
    <LazyWebSocket {...props} />
  </Suspense>
);

export default WebSocket;
