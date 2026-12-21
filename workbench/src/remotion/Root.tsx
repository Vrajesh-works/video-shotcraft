import React from "react";
import { Composition } from "remotion";
import { CARD_LIST } from "../cards/registry";
import { cardFps, cardSize, defaultsOf } from "../cards/types";
import { zodFromCard } from "./zodFromCard";
import { MainComposition } from "../preview/Composition";
import { demoProject } from "../demoProject";
import { projectDuration, projectEndFrame } from "../types";
import type { ProjectData } from "../types";
import { MANIFEST, ORIGINAL } from "../cards/projectCards";
import { buildProjectFromManifest } from "../projectImport";

type MainProps = { project: ProjectData; renderExact?: boolean };
const Main = MainComposition as React.ComponentType<MainProps>;

/** Remotion Studio / CLI entry:
 *  - Main: the whole timeline as one composition (takes the project JSON exported by the workbench; paste JSON into the Props panel on the right)
 *  - ProjImported: the linked film just imported from its manifest with no edits (= Main + the import result)
 *  - ProjOriginal: the film project own original composition (manifest `original`)
 *    the two should match frame for frame; scripts/parity.mjs compares them
 *  - Every card registers one composition; the Zod schema is converted from the workbench schema, and the Studio Inspector generates a tuning form from it */
export const RemotionRoot: React.FC = () => {
  const demo = demoProject();
  return (
    <>
      <Composition
        id="Main"
        component={Main}
        durationInFrames={projectDuration(demo)}
        fps={demo.fps}
        width={demo.width}
        height={demo.height}
        defaultProps={{ project: demo, renderExact: false }}
        calculateMetadata={({ props }) => ({
          // Film export (renderExact) uses the exact content length; the Studio preview leaves 1s of slack
          durationInFrames: props.renderExact
            ? Math.max(2, projectEndFrame(props.project))
            : projectDuration(props.project),
          fps: props.project.fps,
          width: props.project.width,
          height: props.project.height,
        })}
      />
      {MANIFEST && (
        <Composition
          id="ProjImported"
          component={Main}
          durationInFrames={Math.max(2, MANIFEST.total)}
          fps={MANIFEST.fps}
          width={MANIFEST.width}
          height={MANIFEST.height}
          defaultProps={{ project: buildProjectFromManifest(MANIFEST), renderExact: true }}
        />
      )}
      {MANIFEST && ORIGINAL && (
        <Composition
          id="ProjOriginal"
          component={ORIGINAL}
          durationInFrames={Math.max(2, MANIFEST.total)}
          fps={MANIFEST.fps}
          width={MANIFEST.width}
          height={MANIFEST.height}
        />
      )}
      {CARD_LIST.filter((c) => c.kind !== "audio").map((card) => {
        const { width, height } = cardSize(card);
        return (
          <Composition
            key={card.id}
            id={card.id.replace(/[^a-zA-Z0-9-]/g, "-")}
            // Dynamic registration: schema/defaultProps cannot be statically aligned with the types, so leave it to runtime (zod validates)
            component={card.component as React.ComponentType<Record<string, unknown>>}
            durationInFrames={Math.max(2, card.durationInFrames)}
            fps={cardFps(card)}
            width={width}
            height={height}
            schema={zodFromCard(card) as never}
            defaultProps={defaultsOf(card) as never}
          />
        );
      })}
    </>
  );
};
