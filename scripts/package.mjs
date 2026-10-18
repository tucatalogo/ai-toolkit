// Genera dist/<skill>.zip con la carpeta de la skill en la raíz del zip,
// que es lo que espera claude.ai (Ajustes → Capacidades → Skills).
// Uso: npm run zip            → todas las skills
//      npm run zip -- <skill> → solo esa
import { createWriteStream, mkdirSync } from "node:fs";
import { join } from "node:path";
import { ZipArchive } from "archiver";
import { ROOT, resolveSkills } from "./skills.mjs";

const distDir = join(ROOT, "dist");
mkdirSync(distDir, { recursive: true });

for (const skill of resolveSkills(process.argv[2])) {
    const target = join(distDir, `${skill}.zip`);
    await new Promise((resolve, reject) => {
        const output = createWriteStream(target);
        const archive = new ZipArchive({ zlib: { level: 9 } });
        output.on("close", resolve);
        archive.on("error", reject);
        archive.pipe(output);
        archive.directory(join(ROOT, skill), skill);
        archive.finalize();
    });
    console.log(`✔ dist/${skill}.zip`);
}
