{
  description = "TypeScript development environment with Bun";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";
  };

  outputs =
    { self, nixpkgs }:
    let
      supportedSystems = [
        "aarch64-darwin"
        "x86_64-darwin"
        "aarch64-linux"
        "x86_64-linux"
      ];
      forAllSystems =
        f:
        nixpkgs.lib.genAttrs supportedSystems (
          system:
          f {
            pkgs = import nixpkgs { inherit system; };
          }
        );
    in
    {
      devShells = forAllSystems (
        { pkgs }:
        {
          default = pkgs.mkShell {
            packages = with pkgs; [
              bun
              nodejs
              typescript
              typescript-language-server
              nil
              nixfmt
            ];

            shellHook = ''
              export PATH="$PWD/node_modules/.bin:$PATH"
              echo "Bun $(bun --version) | TypeScript $(tsc --version)"
            '';
          };
        }
      );
    };
}
