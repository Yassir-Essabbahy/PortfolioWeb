export interface CaseTexturePair {
  front: string;
  back: string;
}

export const CASE_TEXTURES_BY_PROJECT: Record<string, CaseTexturePair> = {
  "unholy-fog": {
    front: "/models/CaseTextures/UnholyFog_case_front.webp",
    back: "/models/CaseTextures/UnholyFog_case_back.webp",
  },
  "level-212": {
    front: "/models/CaseTextures/Level212_case_front.webp",
    back: "/models/CaseTextures/Level212_case_back.webp",
  },
  "as-a-kid": {
    front: "/models/CaseTextures/AsAKid_case_front.png",
    back: "/models/CaseTextures/AsAKid_case_back.png",
  },
  "finger-luck": {
    front: "/models/CaseTextures/AFingerForLuck_case_front.webp",
    back: "/models/CaseTextures/AFingerFoorLuck_case_back.webp",
  },
  "pharmacy-night-shift": {
    front: "/models/CaseTextures/PharmacyNightShift_case_front.webp",
    back: "/models/CaseTextures/PharmacyNIghtShift_case_back.webp",
  },
  "recording-0217": {
    front: "/models/CaseTextures/Recording_case_front.webp",
    back: "/models/CaseTextures/Recording_case_back.webp",
  },
};
