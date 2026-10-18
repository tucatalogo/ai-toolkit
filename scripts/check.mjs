// Valida cada skill antes de empaquetarla:
// - SKILL.md con frontmatter `name` y `description`.
// - `name` igual al nombre de la carpeta (claude.ai identifica la skill así).
// - Todo `references/<archivo>.md` que se mencione en la skill existe.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { ROOT, resolveSkills } from "./skills.mjs";

const errors = [];

for (const skill of resolveSkills(process.argv[2])) {
    const dir = join(ROOT, skill);
    const skillMd = readFileSync(join(dir, "SKILL.md"), "utf8");

    const frontmatter = skillMd.match(/^---\n([\s\S]*?)\n---/);
    if (!frontmatter) {
        errors.push(`${skill}: SKILL.md no tiene frontmatter (--- … ---)`);
        continue;
    }
    const field = (key) =>
        frontmatter[1].match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1].trim();

    const name = field("name");
    if (!name) errors.push(`${skill}: falta \`name\` en el frontmatter`);
    else if (name !== skill)
        errors.push(
            `${skill}: \`name: ${name}\` no coincide con el nombre de la carpeta`
        );
    if (!field("description"))
        errors.push(`${skill}: falta \`description\` en el frontmatter`);

    const referencesDir = join(dir, "references");
    const texts = [skillMd];
    if (existsSync(referencesDir)) {
        for (const file of readdirSync(referencesDir)) {
            texts.push(readFileSync(join(referencesDir, file), "utf8"));
        }
    }
    const mentioned = new Set(
        texts.flatMap((text) =>
            [...text.matchAll(/references\/([\w.-]+\.md)/g)].map((m) => m[1])
        )
    );
    for (const file of mentioned) {
        if (!existsSync(join(referencesDir, file))) {
            errors.push(`${skill}: se menciona references/${file} y no existe`);
        }
    }
}

if (errors.length) {
    console.error(errors.map((e) => `✖ ${e}`).join("\n"));
    process.exit(1);
}
console.log("✔ Skills válidas");
