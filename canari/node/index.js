// Projet jouet du canari : aucune dependance, il ne sert qu'a faire passer
// node-ci.yml par ses etapes lint, test, build et artefact.
const fs = require("node:fs");
const mode = process.argv[2] || "--test";

if (mode === "--test") {
  if (process.env.CANARI !== "1") {
    console.error("CANARI vaut « " + process.env.CANARI + " » : l'entree « env » n'a pas ete transmise.");
    process.exit(1);
  }
  console.log("Test du canari : l'entree « env » est bien arrivee.");
} else if (mode === "--build") {
  fs.mkdirSync("dist", { recursive: true });
  fs.writeFileSync("dist/canari.txt", "build du canari\n");
  console.log("Build du canari : dist/canari.txt ecrit.");
} else {
  console.error("Mode inconnu : " + mode);
  process.exit(1);
}
