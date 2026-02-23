import { Transition } from '@headlessui/react';
import { Link } from '@inertiajs/react';
import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const DropDownContext = createContext();

const Dropdown = ({ children }) => {
    const [open, setOpen] = useState(false);
    const triggerRef = useRef(null);

    const toggleOpen = () => {
        setOpen((previousState) => !previousState);
    };

    return (
        <DropDownContext.Provider value={{ open, setOpen, toggleOpen, triggerRef }}>
            <div className="relative">{children}</div>
        </DropDownContext.Provider>
    );
};

const Trigger = ({ children }) => {
    const { open, setOpen, toggleOpen, triggerRef } = useContext(DropDownContext);

    return (
        <>
            <div ref={triggerRef} onClick={toggleOpen}>{children}</div>

            {open && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setOpen(false)}
                ></div>
            )}
        </>
    );
};

const Content = ({
    align = 'right',
    width = '48',
    contentClasses = 'py-1 bg-white',
    children,
}) => {
    const { open, setOpen, triggerRef } = useContext(DropDownContext);
    const [position, setPosition] = useState(null);

    useLayoutEffect(() => {
        if (!open || !triggerRef.current) {
            setPosition(null);
            return;
        }
        const rect = triggerRef.current.getBoundingClientRect();
        const gap = 8;
        if (align === 'right') {
            setPosition({
                top: rect.bottom + gap,
                right: window.innerWidth - rect.right,
                left: 'auto',
            });
        } else {
            setPosition({
                top: rect.bottom + gap,
                left: rect.left,
                right: 'auto',
            });
        }
    }, [open, align]);

    let widthClasses = width === '48' ? 'w-48' : '';

    const dropdownContent = (
        <Transition
            show={open}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
        >
            <div
                className={`fixed z-50 rounded-xl border border-slate-200 bg-white py-1 shadow-xl origin-top-right ${widthClasses}`}
                style={position ? { top: position.top, left: position.left, right: position.right } : { visibility: 'hidden' }}
                onClick={() => setOpen(false)}
            >
                <div className={`rounded-xl overflow-hidden ${contentClasses}`}>
                    {children}
                </div>
            </div>
        </Transition>
    );

    return typeof document !== 'undefined'
        ? createPortal(dropdownContent, document.body)
        : null;
};

const DropdownLink = ({ className = '', children, ...props }) => {
    return (
        <Link
            {...props}
            className={
                'block w-full px-4 py-2.5 text-left text-sm text-slate-700 transition hover:bg-slate-50 focus:bg-slate-50 focus:outline-none ' +
                className
            }
        >
            {children}
        </Link>
    );
};

Dropdown.Trigger = Trigger;
Dropdown.Content = Content;
Dropdown.Link = DropdownLink;

export default Dropdown;
