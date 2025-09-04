var isValid = function (s) {
  if (s.length % 2 === 1) return false;

  const match = { ')': '(', ']': '[', '}': '{' };
  const stack = [];

  for (const ch of s) {

    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else {
      if (stack.length === 0 || stack[stack.length - 1] !== match[ch]) {
        return false;
      }
      stack.pop();
    }
  }

  return stack.length === 0;
};