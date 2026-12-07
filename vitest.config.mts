import {defineConfig} from "vitest/config";
import {fileURLToPath} from "node:url";
export default defineConfig({
 resolve:{alias:{"@":fileURLToPath(new URL("./src",import.meta.url))}},
 test:{environment:"jsdom",setupFiles:["./tests/setup.ts"],coverage:{provider:"v8",include:["src/components/**/*.{ts,tsx}","src/lib/validation.ts","src/app/actions.ts"],reporter:["text","html"]}}
});
