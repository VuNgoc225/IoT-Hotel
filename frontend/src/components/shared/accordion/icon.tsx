import React from "react";

interface AccordionStatus {
    isOpen: boolean;
}

export function AccordionIcon(props: AccordionStatus) {
    const icon = () => {
        switch (props.isOpen) {
            case false:
                return (
                    <svg
                        style={{ transition: "transform 0.6s ease" }}
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M7 0C7.55228 0 8 0.447715 8 1V6H13C13.5523 6 14 6.44772 14 7C14 7.55228 13.5523 8 13 8H8V13C8 13.5523 7.55228 14 7 14C6.44772 14 6 13.5523 6 13V8H1C0.447715 8 0 7.55228 0 7C0 6.44772 0.447715 6 1 6H6V1C6 0.447715 6.44772 0 7 0Z"
                            fill="#333333"
                        />
                    </svg>
                );
            case true:
                return (
                    <svg
                        style={{ transition: "transform 0.6s ease" }}
                        width="14"
                        height="2"
                        viewBox="0 0 14 2"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M13 0H8H6H1C0.447715 0 0 0.447715 0 1C0 1.55228 0.447715 2 1 2H6H8H13C13.5523 2 14 1.55228 14 1C14 0.447715 13.5523 0 13 0Z"
                            fill="#333333"
                        />
                    </svg>
                );
        }
    };

    return <>{icon()}</>;
}
