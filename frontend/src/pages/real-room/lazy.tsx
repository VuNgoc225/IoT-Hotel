import React from 'react';

const LazyRoom = React.lazy(() => import('./index'));
const RealRoomPage = () => (
  <React.Suspense fallback="loading...">
    <LazyRoom />
  </React.Suspense>
);

export default RealRoomPage;
