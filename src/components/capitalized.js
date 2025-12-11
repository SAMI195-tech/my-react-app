export function capitalizeAfterFullStop(text) {
  return text
    .split('.')
    .map(sentence => {
      const trimmed = sentence.trim();
      if (trimmed.length === 0) return '';
      return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
    })
    .join('. ');
}
