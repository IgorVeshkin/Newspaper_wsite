import type { CurrentUser } from "./auth";

export interface MainLayoutContext {
    user: CurrentUser | null;
}