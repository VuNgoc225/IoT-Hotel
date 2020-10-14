import React, { useEffect, useRef, useState } from 'react';
import { AccordionIcon } from './icon';
import './index.scss';

export interface AccordionData {
  title?: string;
  content?: string | JSX.Element;
  isOpen?: boolean;
  onChange?: any;
}

export function Accordion(props: AccordionData): JSX.Element {
  const content = useRef<any>(null);

  const [setHeight, setHeightState] = useState('');
  const [isOpen, setOpen] = useState(props.isOpen ?? false);

  useEffect(() => {
    setOpen(props.isOpen ?? false);
    !!props.isOpen ? setHeightState(`${content?.current?.scrollHeight}px`) : setHeightState('0px')
  }, [props.isOpen]);

  function toggleAccordion() {
    setOpen(!isOpen);
    setHeightState(isOpen ? '0px' : `${content?.current?.scrollHeight}px`);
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
      <div
        className={`share-accordion-content-wrap ${isOpen ? 'open' : 'closed'}`}
        ref={content}
        style={{
          maxHeight: `${setHeight}`,
        }}
      >
        <div className="share-accordion-content">{props.content}</div>
      </div>
    </div>
  );
}
