import React, { useEffect, useRef, useState } from 'react';
import { AccordionIcon } from './icon';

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
    <div className="flex flex-col">
      <button
        className={`flex p-2 items-center justify-between border-b-1 ${
          isOpen ? '' : ''
        }`}
        onClick={toggleAccordion}
      >
        <p className="">{props.title}</p>
        <AccordionIcon isOpen={isOpen} />
      </button>
      <div
        ref={content}
        style={{
          maxHeight: `${setHeight}`,
          transition: 'max-height 0.6s ease',
        }}
        className="overflow-hidden"
      >
        <div className="">{props.content}</div>
      </div>
    </div>
  );
}
