import React from 'react';
import { Toggle, ToggleData } from '../../components/shared/toggle';

function ToggleExample(): JSX.Element {
  const toggles: ToggleData[] = [
    {
      checked: false,
      checkedLabel: 'Light',
      uncheckedLabel: 'Dark',
      onChange: onchangeToggle,
    },
    {
      checked: true,
    },
    {
      checkedLabel: 'Turn on',
      uncheckedLabel: 'Turn off',
      checked: true,
    },
  ];

  function onchangeToggle(data: ToggleData): void {
    alert('on change toggle to: ' + data.checked);
  }

  return (
    <div className="grid grid-flow-col grid-cols-3 grid-rows-3 gap-4 p-4">
      {toggles.map(
        ({ checked, checkedLabel, uncheckedLabel, onChange }, idx) => {
          return (
            <div key={idx}>
              <Toggle
                checkedLabel={checkedLabel}
                uncheckedLabel={uncheckedLabel}
                checked={checked}
                onChange={onChange}
              />
            </div>
          );
        }
      )}
    </div>
  );
}

export default ToggleExample;
