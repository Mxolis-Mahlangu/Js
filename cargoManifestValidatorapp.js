// hello we  are the tacking crago company!!!
function normalizeUnits(manifest) {
  let newWeight = manifest.weight;

  if (manifest.unit === "lb") {
    newWeight = manifest.weight * 0.45;
  } else if (manifest.unit === "kg") {
    newWeight = manifest.weight;
  }

  return {
    ...manifest,
    weight: newWeight,
    unit: "kg"
  };
}

function validateManifest(manifest) {
  let errors = {};

  // Check containerId
  if (manifest.containerId === undefined) {
    errors.containerId = "Missing";
  } else if (!Number.isInteger(manifest.containerId) || manifest.containerId <= 0) {
    errors.containerId = "Invalid";
  }

  // Check destination
  if (manifest.destination === undefined) {
    errors.destination = "Missing";
  } else if (typeof manifest.destination !== "string" || manifest.destination.trim() === "") {
    errors.destination = "Invalid";
  }

  // Check weight
  if (manifest.weight === undefined) {
    errors.weight = "Missing";
  } else if (typeof manifest.weight !== "number" || manifest.weight <= 0 || !Number.isFinite(manifest.weight)) {
    errors.weight = "Invalid";
  }

  // Check unit
  if (manifest.unit === undefined) {
    errors.unit = "Missing";
  } else if (manifest.unit !== "kg" && manifest.unit !== "lb") {
    errors.unit = "Invalid";
  }

  // Check hazmat
  if (manifest.hazmat === undefined) {
    errors.hazmat = "Missing";
  } else if (typeof manifest.hazmat !== "boolean") {
    errors.hazmat = "Invalid";
  }

  return errors;
}

function processManifest(manifest) {
  let errors = validateManifest(manifest);

  if (Object.keys(errors).length === 0) {
    let normalizedManifest = normalizeUnits(manifest);

    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalizedManifest.weight} kg`);

  } else {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(errors);
  }
}
