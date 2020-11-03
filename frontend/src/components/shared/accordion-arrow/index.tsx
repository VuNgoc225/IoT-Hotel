import React, { useEffect, useRef, useState } from 'react';
import { Collapse } from 'reactstrap';
import { AccordionIcon } from './icon';
import './index.scss';

export interface AccordionData {
  title?: string;
  children?: string | JSX.Element;
  isOpen?: boolean;
  onChange?: any;
}

export function AccordionArrow(props: AccordionData): JSX.Element {
  const [isOpen, setOpen] = useState(props.isOpen ?? false);

  function toggleAccordion() {
    setOpen(!isOpen);
    props.onChange &&
      props.onChange({
        title: props.title,
        isOpen: !isOpen,
      });
  }

  return (
    <div className="arrow-accordion">
      <button className="arrow-accordion-title" onClick={toggleAccordion}>
        <p className="arrow-accordion-title-text">{props.title}</p>
        <AccordionIcon isOpen={isOpen} />
      </button>
      <Collapse isOpen={isOpen}>
        <div className="arrow-accordion-content-wrap">
          <div className="arrow-accordion-content">{props.children}</div>
        </div>
      </Collapse>
    </div>
  );
}
