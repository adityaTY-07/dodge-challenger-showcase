export interface CarSpecs {
    label: string;
    value: string;
    unit: string;
}

export interface CarContent {
    id: string;
    brand: string;
    model: string;
    hero: {
        title: string;
        badge: string;
        tagline: string;
    };
    stance: {
        title: string;
        description: string;
        specs: string[];
    };
    power: {
        title: string;
        engine: string;
        torque: string;
        hp: string;
        description: string;
    };
    performance: {
        engineName: string;
        engineDescription: string;
        visualLabel: string; // e.g., "V8"
    };
}

export interface CarAssets {
    video: {
        path: string;
        duration: number;
        startOffset: number;
    };
}

export interface CarConfig {
    id: string;
    content: CarContent;
    assets: CarAssets;
    specs: CarSpecs[];
    themeColor: string; // hex code for accents
}
