import React from 'react';
import { ButtonCircle } from '../../components/shared/button-circle';
import { CinemaIcon } from '../../components/shared/icons/cinema';
import { CleanUpIcon } from '../../components/shared/icons/clean-up';
import { DisturbIcon } from '../../components/shared/icons/disturb';
import { EmergencyIcon } from '../../components/shared/icons/emergency';
import { MoonIcon } from '../../components/shared/icons/moon';
import { RelaxIcon } from '../../components/shared/icons/relax';

export function ButtonCircleExample() {
  return (
    <div className="grid grid-flow-col grid-cols-3 grid-rows-3 gap-4 p-4">
      <div className="flex items-center justify-center">
        <ButtonCircle
          icon={MoonIcon({ color: '' })}
          activeIcon={MoonIcon({ color: '#FFFFFF' })}
          isActive={false}
          text="Sleeping"
        />
      </div>
      <div className="flex items-center justify-center">
        <ButtonCircle
          icon={RelaxIcon({
            color: '#64D5FC',
          })}
          activeIcon={RelaxIcon({ color: '' })}
          isActive={false}
          text="Relax"
        />
      </div>
      <div className="flex items-center justify-center">
        <ButtonCircle
          icon={CinemaIcon({
            color: '',
          })}
          activeIcon={CinemaIcon({ color: '#FFFFFF' })}
          isActive={false}
          text="Cinema"
        />
      </div>
      <div className="flex items-center justify-center">
        <ButtonCircle
          icon={CleanUpIcon({
            color: '',
          })}
          activeIcon={CleanUpIcon({ color: '#FFFFFF' })}
          isActive={false}
          text="Clean Up"
        />
      </div>
      <div className="flex items-center justify-center">
        <ButtonCircle
          icon={EmergencyIcon({
            color: '',
          })}
          activeIcon={EmergencyIcon({ color: '#FFFFFF' })}
          isActive={false}
          text="Emergency"
        />
      </div>
      <div className="flex items-center justify-center">
        <ButtonCircle
          icon={DisturbIcon({
            color: '',
          })}
          activeIcon={DisturbIcon({ color: '#FFFFFF' })}
          isActive={false}
          text="Do Not Disturb"
        />
      </div>
    </div>
  );
}
