/** External film project source (workbench/proj symlink -> <project>/src, Vite/webpack alias @proj).
 *  Declared as any modules: the film project does not take part in this project strict tsc check; the project source is authoritative for itself. */
declare module "@proj/*";

/** Shot card demo source (workbench/demosrc -> ../demos, alias @demos).
 *  Also excluded from strict tsc: demo source is guarded by the repo CI own tsc gate. */
declare module "@demos/*";
