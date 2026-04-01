import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Inquiry {
    name: string;
    email: string;
    message?: string;
    timestamp: bigint;
    assetSize: string;
    phone: string;
    industry: string;
}
export interface backendInterface {
    getAllInquiries(): Promise<Array<Inquiry>>;
    submitInquiry(industry: string, assetSize: string, name: string, email: string, phone: string, message: string | null): Promise<void>;
}
