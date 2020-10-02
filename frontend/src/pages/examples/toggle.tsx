import React from 'react';
import { Toggle } from '../../components/shared/toggle';

export function ToggleExample() {
  return (
    <div className="grid grid-flow-col grid-cols-3 grid-rows-3 gap-4 p-4">
      <div>
        <Toggle checkedLabel="Light" uncheckedLabel="Dark" checked={false} />
      </div>
      <div>
        <Toggle checked={true} />
      </div>
      <div>
        <Toggle
          checkedLabel="Turn on"
          uncheckedLabel="Turn off"
          checked={true}
        />
      </div>
    </div>
  );
}
