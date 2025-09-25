const fieldMapping = require('../config/fieldMapping.json');

function resolveFieldValue(data, path) {
  try {
    // Handle array with condition patterns like "exercises[id=235].setList[0].time"
    if (path.includes('[') && path.includes('=')) {
      return resolveArrayWithCondition(data, path);
    }
    
    // Handle array with index patterns like "exercises[0].name"
    if (path.includes('[') && !path.includes('=')) {
      return resolveArrayWithIndex(data, path);
    }
    
    // Handle simple nested paths like "vitalsMap.vitals.heart_rate"
    return resolveNestedPath(data, path);
  } catch (error) {
    console.warn(`Failed to resolve path: ${path}`, error.message);
    return null;
  }
}

function resolveNestedPath(data, path) {
  return path.split('.').reduce((obj, key) => {
    return obj && obj[key] !== undefined ? obj[key] : null;
  }, data);
}

function resolveArrayWithCondition(data, path) {
  const match = path.match(/^(.+?)\[(.+?)=(.+?)\]\.(.+)$/);
  if (!match) return null;
  
  const [, arrayPath, conditionKey, conditionValue, remainingPath] = match;
  const array = resolveNestedPath(data, arrayPath);
  
  if (!Array.isArray(array)) return null;
  
  // Find item matching condition
  const item = array.find(item => 
    item[conditionKey] == conditionValue || item[conditionKey] === conditionValue
  );
  
  return item ? resolveNestedPath(item, remainingPath) : null;
}

function resolveArrayWithIndex(data, path) {
  const match = path.match(/^(.+?)\[(\d+)\]\.(.+)$/);
  if (!match) return null;
  
  const [, arrayPath, index, remainingPath] = match;
  const array = resolveNestedPath(data, arrayPath);
  
  if (!Array.isArray(array) || !array[parseInt(index)]) return null;
  
  return resolveNestedPath(array[parseInt(index)], remainingPath);
}

function classifyValue(value, classification) {
  const classifications = fieldMapping.classifications[classification];
  if (!classifications || value === null || value === undefined) {
    return { category: 'unknown', color: '#6b7280' };
  }
  
  const numValue = parseFloat(value);
  if (isNaN(numValue)) {
    return { category: 'unknown', color: '#6b7280' };
  }
  
  for (const [category, range] of Object.entries(classifications)) {
    if (numValue >= range.min && numValue <= range.max) {
      return { category, color: range.color };
    }
  }
  
  return { category: 'unknown', color: '#6b7280' };
}

function resolveAllFields(data, assessmentType) {
  const resolvedData = {};
  
  // Process all configured fields dynamically
  for (const [fieldKey, fieldConfig] of Object.entries(fieldMapping.fields)) {
    const value = resolveFieldValue(data, fieldConfig.path);
    const classification = classifyValue(value, fieldConfig.classification);
    
    resolvedData[fieldKey] = {
      value,
      unit: fieldConfig.unit,
      classification: classification.category,
      color: classification.color,
      sections: fieldConfig.sections
    };
  }
  
  return resolvedData;
}

module.exports = {
  resolveFieldValue,
  classifyValue,
  resolveAllFields
};