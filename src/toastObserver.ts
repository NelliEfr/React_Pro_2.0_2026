import type { ToastModel } from './types.ts';

type Subscriber = (toast: ToastModel) => void;

class ToastObserver {
    private subscribers: Subscriber[] = [];

    public subscribe(subscriber: Subscriber) {
        this.subscribers.push(subscriber);

        return () => {
            this.subscribers = this.subscribers.filter((sub) => sub !== subscriber);
        };
    }

    public notify(toast: Omit<ToastModel, 'id'>) {
        const newToast = {
            ...toast,
            id: String(Date.now()),
        };

        this.subscribers.forEach((subscriber) => subscriber(newToast));
    }
}

export const toastObserver = new ToastObserver();
