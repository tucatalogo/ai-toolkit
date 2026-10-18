import { readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

// Una skill es cualquier carpeta de primer nivel que tenga un SKILL.md.
export function listSkills() {
    return readdirSync(ROOT, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
        .map((entry) => entry.name)
        .filter((name) => existsSync(join(ROOT, name, "SKILL.md")));
}

// Si se pasa un nombre, solo esa skill; si no, todas.
export function resolveSkills(requested) {
    const skills = listSkills();
    if (!requested) return skills;
    if (!skills.includes(requested)) {
        console.error(
            `No existe la skill "${requested}". Disponibles: ${skills.join(", ")}`
        );
        process.exit(1);
    }
    return [requested];
}
