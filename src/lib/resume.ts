import { access, readFile } from "node:fs/promises";
import path from "node:path";

export async function hasResume() {
  try {
    const file = path.join(process.cwd(), "public", "resume.pdf");
    await access(file);
    const data = await readFile(file);
    return data.subarray(0, 5).toString() === "%PDF-";
  } catch {
    return false;
  }
}
