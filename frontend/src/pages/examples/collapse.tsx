import React, { useState } from 'react';
import { Accordion, AccordionData } from '../../components/shared/accordion';

function CollapseExample(): JSX.Element {
  const myComponent = (
    <div className="p-2">
      <>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={onClick}
      >
        Button
      </button>
    </div>
  );

  const example1: AccordionData[] = [
    {
      title: 'Scenario',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      title: 'Door',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      title: 'Lighting',
      content: myComponent,
      isOpen: true,
    },
  ];

  const example2: AccordionData[] = [
    {
      title: 'Scenario',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      title: 'Door',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
      title: 'Lighting',
      content: myComponent,
      isOpen: true,
    },
  ];

  const [example2Value, setExample2] = useState(example2);

  function onClick() {
    // TODO: something
  }

  function handleChangeOpen(data: AccordionData): void {
    setExample2(
      example2.map((item) => {
        item.title !== data.title && (item.isOpen = false);
        item.title === data.title && (item.isOpen = true);
        return item;
      })
    );
  }

  return (
    <div className="grid grid-flow-col grid-cols-2 gap-4">
      <div className="p-2">
        <p className="font-bold text-gray-500">Example 1: Default</p>
        <div>
          {example1.map(({ title, content, isOpen }, idx) => {
            return (
              <Accordion
                key={idx}
                title={title}
                content={content}
                isOpen={isOpen}
              />
            );
          })}
        </div>
      </div>
      <div className="p-2">
        <p className="font-bold text-gray-500">
          Example 2: Only open a element at a point
        </p>
        <div>
          {example2Value.map(({ title, content, isOpen }, idx) => {
            return (
              <Accordion
                key={idx}
                title={title}
                content={content}
                isOpen={isOpen}
                onChange={handleChangeOpen}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CollapseExample;
