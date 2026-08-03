import { useEffect, useRef, useState, type FC, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { getModalContainer } from './utils.ts';
import './styles.scss';
import { MdOutlineClose } from 'react-icons/md';

interface Props {
    isOpen: boolean;
    title: string;
    body: ReactNode;
    closeHandler: () => void;
}

export const Modal: FC<Props> = ({ isOpen, ...restProps }) => {
    const [innerIsOpen, setInnerIsOpen] = useState(false);
    const [additionalClasses, setAdditionalClasses] = useState('');

    const modalContainer = getModalContainer();

    useEffect(() => {
        if (isOpen) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setAdditionalClasses('myModal__overlay--open');
        } else {
            setTimeout(() => {
                setAdditionalClasses('');
            }, 350);
        }

        setTimeout(
            () => {
                setInnerIsOpen(isOpen);
            },
            isOpen ? 250 : 500,
        );
    }, [isOpen]);

    if (!modalContainer || (!isOpen && !innerIsOpen)) return null;

    return createPortal(
        <div className={`myModal__overlay ${additionalClasses}`}>
            {innerIsOpen && <ModalInner {...restProps} isOpen={isOpen} />}
        </div>,
        modalContainer,
    );
};

const ModalInner: FC<Props> = ({ title, body, closeHandler, isOpen }) => {
    const ref = useRef<HTMLDivElement>(null);

    const [additionalClasses, setAdditionalClasses] = useState('');

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent): void => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                closeHandler();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [closeHandler]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAdditionalClasses(isOpen ? 'myModal__container--open' : '');
    }, [isOpen]);

    return (
        <div ref={ref} className={`myModal__container ${additionalClasses}`}>
            <div className="myModal__header">
                <span className="myModal__title">{title}</span>
                <MdOutlineClose onClick={closeHandler} className="myModal__closeIcon" />
            </div>
            <div>{body}</div>
        </div>
    );
};
