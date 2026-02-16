import { CarConfig } from "@/types";

export const cars: CarConfig[] = [
    {
        id: "challenger-srt-hellcat",
        themeColor: "#b91c1c", // srt-red
        assets: {
            video: {
                path: "/video/challenger.mp4",
                duration: 6,
                startOffset: 0.5,
            },
        },
        content: {
            id: "hellcat",
            brand: "Dodge",
            model: "Challenger SRT",
            hero: {
                title: "Dodge Challenger SRT",
                badge: "707 HP",
                tagline: "Domestic. Not Domesticated.",
            },
            stance: {
                title: "Widebody Package",
                description: "3.5-inch wider track. 20x11-inch Devil's Rim aluminum wheels. Pirelli P Zero summer tires.",
                specs: ["3.5\" Wider", "20x11\" Wheels", "305/35ZR20 Tires"],
            },
            power: {
                title: "Supercharged HEMI",
                engine: "6.2L V8",
                torque: "650 lb-ft",
                hp: "707 HP",
                description: "The most powerful muscle car ever produced. Supercharged 6.2L HEMI® SRT V8 engine.",
            },
            performance: {
                engineName: "6.2L HEMI® V8",
                engineDescription: "The Supercharged 6.2L HEMI® V8 engine is the soul of the Challenger SRT® Hellcat. Ideally mated to the TorqueFlite® 8-speed automatic transmission, it delivers startling performance that redefines the muscle car era.",
                visualLabel: "V8",
            },
        },
        specs: [
            { label: "Horsepower", value: "707", unit: "HP" },
            { label: "Torque", value: "650", unit: "LB-FT" },
            { label: "0-60 MPH", value: "3.6", unit: "SEC" },
            { label: "Quarter Mile", value: "11.2", unit: "SEC" },
            { label: "Top Speed", value: "199", unit: "MPH" },
            { label: "Lateral G", value: "0.96", unit: "G" },
        ],
    },
    // Example of how to add a second car:
    /*
    {
      id: "viper-acr",
      themeColor: "#000000",
      assets: { video: { path: "/video/viper.mp4", duration: 5, startOffset: 0 } },
      ...
    }
    */
];
