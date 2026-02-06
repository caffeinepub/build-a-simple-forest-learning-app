import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Action {
    title: string;
    description: string;
}
export interface ForestFact {
    title: string;
    description: string;
}
export interface Threat {
    title: string;
    description: string;
    mitigation: string;
}
export interface backendInterface {
    getAllEducationalContent(): Promise<{
        threats: Array<Threat>;
        actions: Array<Action>;
        facts: Array<ForestFact>;
    }>;
}
