// jest.config.ts
import type { Config } from "jest";

const config: Config = {
  // Usamos jsdom para emular el DOM en las pruebas
  testEnvironment: "jest-environment-jsdom",
  // Transformar TS/TSX con ts-jest
  transform: {
    "^.+\\.tsx?$": ["ts-jest", { tsconfig: "tsconfig.json" }],
  },
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],
  setupFilesAfterEnv: ["<rootDir>/SetupTest.ts"], // Usa tu archivo existente
  testMatch: ["**/?(*.)+(test).[tj]sx"],
  // Soporte para imports absolutos si los usas (opcional)
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },
};

export default config;
