import { AudioWaveform, Clapperboard, Flame, Palette, Puzzle, type LucideIcon } from "lucide-react";
import type { CategoryId } from "@/config/product";

export const categoryIcons: Record<CategoryId, LucideIcon> = {
  transitions: Clapperboard,
  luts: Palette,
  sfx: AudioWaveform,
  vfx: Flame,
  plugins: Puzzle,
};
