import type { KitConfig } from "./kit/settings.ts";

/** What Haidao registers with the workshop kit's settings. */
export const kitConfig: KitConfig = {
  workshop: "haidao",
  reading: [
    { id: "original", label: "Classical Chinese", sample: "相多為法", lang: "zh-Hant" },
    { id: "transliteration", label: "Pinyin in the word lists", sample: "xiāng duō" },
    { id: "translation", label: "English", sample: "Use the excess as divisor." },
  ],
};
