import React from 'react';

const LazyRoom = React.lazy(() => import('./index'));
const RoomPage = () => (
  <React.Suspense fallback="loading...">
    <LazyRoom />
  </React.Suspense>
);

export default RoomPage;
