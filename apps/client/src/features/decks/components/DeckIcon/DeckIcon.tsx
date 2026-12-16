"use client";

import {
  IconBoltFillDuo18,
  IconBookOpenFillDuo18,
  IconFolderFillDuo18,
  IconLayers3FillDuo18,
  IconSparkle3FillDuo18,
  IconTagFillDuo18,
} from "nucleo-ui-essential-fill-duo-18";
import type { DeckAccentHue, DeckIconKey } from "../../types";
import { getAccentIconColor } from "../../utils/deckHierarchyHelpers";

interface DeckIconProps {
  icon: DeckIconKey;
  accent: DeckAccentHue;
  isDark: boolean;
  size?: number;
}

export function DeckIcon({ icon, accent, isDark, size = 18 }: DeckIconProps) {
  const color = getAccentIconColor(accent, isDark);
  const props = { size, style: { color }, "aria-hidden": true as const };

  switch (icon) {
    case "layers":
      return <IconLayers3FillDuo18 {...props} />;
    case "book":
      return <IconBookOpenFillDuo18 {...props} />;
    case "bolt":
      return <IconBoltFillDuo18 {...props} />;
    case "sparkle":
      return <IconSparkle3FillDuo18 {...props} />;
    case "tag":
      return <IconTagFillDuo18 {...props} />;
    case "folder":
    default:
      return <IconFolderFillDuo18 {...props} />;
  }
}
