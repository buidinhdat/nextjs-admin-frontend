import { createHttp } from "./base";

export const authHttp = createHttp(
    process.env.NEXT_PUBLIC_AUTH_API_URL!
);
