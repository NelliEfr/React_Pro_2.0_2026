import { createPortal } from 'react-dom';
import './styles.scss';
import { useCallback, useEffect, useState } from 'react';
import type { ToastModel } from './types.ts';
import { toastObserver } from './toastObserver.ts';

export const ToastContainer = () => {
    return createPortal(
        <div className="myToast__container myToast__container--top-right">
            <TostManager />
        </div>,
        document.body,
    );
};

type RemoveHandler = (id: ToastModel['id']) => void;

export const TostManager = () => {
    const [toasts, setToasts] = useState<ToastModel[]>([]);

    useEffect(() => {
        const subscriber = (toast: ToastModel) => setToasts((prev) => [toast, ...prev]);

        const unsubscribe = toastObserver.subscribe(subscriber);

        return unsubscribe;
    }, []);

    const removeHandler: RemoveHandler = useCallback((id) => {
        setToasts((prev) => prev.filter((el) => el.id !== id));
    }, []);

    return toasts.map((toast) => <Toast removeHandler={removeHandler} {...toast} key={toast.id} />);
};

export const Toast = ({ id, type, title, removeHandler }: ToastModel & { removeHandler: RemoveHandler }) => {
    useEffect(() => {
        const timeOutId = setTimeout(() => {
            removeHandler(id);
        }, 5e3);

        return () => clearTimeout(timeOutId);
    }, [id, removeHandler]);

    return (
        <div className={`myToast__toast myToast__toast--${type}`}>
            {title} <button onClick={() => removeHandler(id)}>Закрыть</button>
        </div>
    );
};
