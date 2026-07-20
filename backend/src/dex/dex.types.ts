export interface DexConfig {

    id: string;

    network: string;

    name: string;

    protocol: "v2" | "v3";

    factory: string;

    router?: string;

    enabled: boolean;

}