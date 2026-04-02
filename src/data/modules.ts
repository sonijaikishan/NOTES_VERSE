export interface Module {
   id: string;
   name: string;
   tagline: string;
   price: string;
   description: string;
   folderPath: string;
   themeColor: string;
   gradient: string;
   features: string[];
   stats: { label: string; val: string }[];
   section1: { title: string; subtitle: string };
   section2: { title: string; subtitle: string };
   section3: { title: string; subtitle: string };
   section4: { title: string; subtitle: string };
}

export const modules: Module[] = [
   {
       id: "core",
       name: "Zen Editor",
       tagline: "Focus redefined.",
       price: "Free",
       description: "Markdown Support - Bi-directional Links - Cloud Sync",
       folderPath: "/images/zen",
       themeColor: "#818CF8",
       gradient: "linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)",
       features: ["Distraction-free", "Instant Sync", "Graph View"],
       stats: [{ label: "Latency", val: "10ms" }, { label: "Uptime", val: "99.9%" }, { label: "Storage", val: "Unlimited" }],
       section1: { title: "Zen Editor.", subtitle: "Write at the speed of thought." },
       section2: { title: "The Universe in a Page.", subtitle: "Connect ideas with neural-link style backlinking." },
       section3: { title: "Total Privacy.", subtitle: "End-to-end encryption. Your thoughts stay yours." },
       section4: { title: "The core of your second brain.", subtitle: "" }
   },
   {
       id: "collab",
       name: "Galaxy Sync",
       tagline: "Teamwork without friction.",
       price: "$9/mo",
       description: "Real-time Editing - Shared Workspaces - Version Control",
       folderPath: "/images/galaxy",
       themeColor: "#EC4899",
       gradient: "linear-gradient(135deg, #4C1D95 0%, #831843 100%)",
       features: ["Multi-user", "Live Presence", "Infinite History"],
       stats: [{ label: "Collab", val: "Real-time" }, { label: "Nodes", val: "Global" }, { label: "Security", val: "AES-256" }],
       section1: { title: "Galaxy Sync.", subtitle: "Sync across dimensions." },
       section2: { title: "Shared Intelligence.", subtitle: "Build your team's knowledge base in real-time." },
       section3: { title: "Conflict-Free.", subtitle: "Advanced CRDT logic ensures no data is ever lost." },
       section4: { title: "Collaboration at lightspeed.", subtitle: "" }
   }
];
