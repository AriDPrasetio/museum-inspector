import { wings, artifacts } from "./data.js";

const state = {
  selectedWingId: null,
  selectedEra: "all",
  selectedMediums: [],
  activeArtifactId: null,
  lastTriggerEl: null,
};

const validWingIds = new Set(wings.map((wing) => wing.id));
const orphanArtifacts = artifacts.filter(
  (item) => !validWingIds.has(item.wingId),
);

console.info(
  `Sayap dimuat: ${wings.length}, Artefak dimuat: ${artifacts.length}`,
);
if (orphanArtifacts.length > 0) {
  console.warn(`Artefak dengan wingId tidak valid`, orphanArtifacts);
}
console.debug("State awal:", state);
