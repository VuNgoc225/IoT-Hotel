import React, { useRef, useState } from "react";
import { AccordionIcon } from "./icon";

export function Accordion(props: any) {
    const [isActive, setActiveState] = useState(false);
    const [setHeight, setHeightState] = useState("0px");
    const [isOpen, setOpen] = useState(false);

    const content = useRef<any>(null);

    function toggleAccordion() {
        setActiveState(!isActive ? true : false);
        setHeightState(
            isActive ? "0px" : `${content?.current?.scrollHeight}px`
        );
        setOpen(isActive ? false : true);
    }

    return (
        <div className="flex flex-col">
            <button
                className={`flex p-2 items-center justify-between border-b-1 ${
                    isActive ? "" : ""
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
                    transition: "max-height 0.6s ease",
                }}
                className="overflow-hidden"
            >
                <div className="">{props.content}</div>
            </div>
        </div>
    );
}
