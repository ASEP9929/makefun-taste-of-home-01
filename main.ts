import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sweet-soy nasi goreng under a lacy fried egg: press yesterday's garlic rice flat in the hot wok, don't touch it for ninety seconds, fold once — the crackly crust everyone politely fights over.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
