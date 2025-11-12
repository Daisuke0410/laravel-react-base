export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    ziggy: {
        url: string;
        port: number | null;
        defaults: Record<string, unknown>;
        location: string;
        query: Record<string, unknown>;
    };
};