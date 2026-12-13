import React from "react";
import { Composition } from "remotion";
import { ChatDemo } from "./ChatDemo";
export const Root: React.FC = () => (
  <Composition id="ChatDemo" component={ChatDemo} durationInFrames={720} fps={30} width={1080} height={1080} />
);
