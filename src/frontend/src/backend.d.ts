import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Birthday {
    day: bigint;
    month: bigint;
    year: bigint;
}
export type Time = bigint;
export interface Score {
    score: bigint;
    timestamp: Time;
    playerName: string;
}
export interface backendInterface {
    addScore(playerName: string, score: bigint): Promise<void>;
    getAllScores(): Promise<Array<Score>>;
    getBirthday(name: string): Promise<Birthday>;
    getGreetingCount(): Promise<bigint>;
    getLoveLetter(): Promise<string>;
    incrementGreetingCount(): Promise<bigint>;
    setBirthday(name: string, day: bigint, month: bigint, year: bigint): Promise<void>;
    setLoveLetter(content: string): Promise<void>;
}
