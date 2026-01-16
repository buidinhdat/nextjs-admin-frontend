import { createHttp } from "./base";

export const adminHttp = createHttp(
    process.env.NEXT_PUBLIC_ADMIN_API_URL!
);
