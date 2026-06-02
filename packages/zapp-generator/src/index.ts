import { compileZApp } from "./compiler/app.compiler";

export function generateZApp(ir: any) {
  return compileZApp(ir);
}