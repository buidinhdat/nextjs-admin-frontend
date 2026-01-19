type NotifyType = "error" | "success" | "warning";

type NotifyPayload = {
    type: NotifyType;
    message: string;
};

let listeners: ((payload: NotifyPayload) => void)[] = [];

export const notify = (payload: NotifyPayload) => {
    listeners.forEach((l) => l(payload));
};

export const subscribeNotify = (
    listener: (payload: NotifyPayload) => void
) => {
    listeners.push(listener);
};