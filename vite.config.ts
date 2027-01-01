/**
 * This is the base config for vite.
 * When building, the adapter config is used which loads this file and extends it.
 */
import { qwikVite } from "@qwik.dev/core/optimizer";
import { qwikRouter } from "@qwik.dev/router/vite";
import { defineConfig, type UserConfig } from "vite";
import pkg from "./package.json" with { type: "json" };

type PkgDep = Record<string, string>;
const { dependencies = {}, devDependencies = {} } = pkg as unknown as {
  dependencies?: PkgDep;
  devDependencies?: PkgDep;
};
errorOnDuplicatesPkgDeps(devDependencies, dependencies);

export default defineConfig((): UserConfig => {
  return {
    resolve: {
      tsconfigPaths: true,
    },
    plugins: [qwikRouter(), qwikVite()],
    optimizeDeps: {
      exclude: [],
    },
    server: {
      headers: {
        "Cache-Control": "public, max-age=0",
      },
    },
    preview: {
      headers: {
        "Cache-Control": "public, max-age=600",
      },
    },
  };
});

function errorOnDuplicatesPkgDeps(
  devDependencies: PkgDep,
  dependencies: PkgDep,
): void {
  const duplicateDeps = Object.keys(devDependencies).filter((dep) =>
    Boolean(dependencies[dep]),
  );

  if (duplicateDeps.length > 0) {
    throw new Error(
      `Warning: The dependency "${duplicateDeps.join(", ")}" is listed in both "devDependencies" and "dependencies". Please keep each dependency in only one of them.`,
    );
  }
}
