import React, { useState } from 'react';
import './index.scss';

export interface FooterData {

}

export function Footer(props: FooterData): JSX.Element {
  return (
    <div className="footer">
      <div className="footer-mobi">
        <ul>
          <li className="li-explore">
            <a href="/explore">
              <span className="icon-icon-explore-active"><span className="path1"></span></span>
              Explore
            </a></li>
          <li className="li-reservation "><a href="/reservation"><span className="icon-reservation2"></span>Reservation</a></li>
          <li className="li-inbox "><a href="/inbox"><span className="icon-icon-inbox2"></span>Inbox</a></li>
          <li className="li-room-control is-active"><a href="/room_control"><span className="icon-icon-setting-active"></span>Room Control</a></li>
          <li className="li-setting "><a href="/setting"><span className="icon-settings"></span>Setting</a></li>
        </ul>
      </div>
    </div>
  );
}
