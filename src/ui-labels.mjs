import { messages } from './ui-text.mjs';

// Escape all strings, including any substitutions, before producing HTML.
export function labels(t) {
  return (key, values = {}) => {
    if (!Object.hasOwn(messages,key)) throw Error('Unknown Android label '+key);
    return t(...messages[key]).trim().replace(/\{(\w+)\}/g, (_,slot)=>{
      if (!Object.hasOwn(values,slot)) throw Error('Missing '+key+'.'+slot);
      return values[slot];
    }).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('\n','<br>');
  };
}
