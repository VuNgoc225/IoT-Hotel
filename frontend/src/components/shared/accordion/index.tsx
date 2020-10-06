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
  const [setHeight, setHeightState] = useState(
    !!props.isOpen ? `${content?.current?.scrollHeight}px` : '0px'
  );
  const [isOpen, setOpen] = useState(props.isOpen ?? false);

  useEffect(() => {
    setOpen(props.isOpen ?? false);
    setHeightState(
      !props.isOpen ? '0px' : `${content?.current?.scrollHeight}px`
    );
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
        className="share-accordion-content-wrap"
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
