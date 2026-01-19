"use client";

import { useEffect } from "react";
import { toast } from "react-toastify";
import {subscribeNotify} from "@/services/http/notification.service";

export default function ToastListener() {
    useEffect(() => {
        subscribeNotify(({ type, message }) => {
            toast[type](message);
        });
    }, []);

    return null;
}
