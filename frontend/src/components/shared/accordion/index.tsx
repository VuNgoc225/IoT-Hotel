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

export function Accordion(props: AccordionData): JSX.Element {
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
    <div className="share-accordion">
      <button className="share-accordion-title" onClick={toggleAccordion}>
        <p className="share-accordion-title-text">{props.title}</p>
        <AccordionIcon isOpen={isOpen} />
      </button>
      <Collapse isOpen={isOpen}>
        <div className="share-accordion-content-wrap">
          <div className="share-accordion-content">{props.children}</div>
        </div>
      </Collapse>
    </div>
  );
}
