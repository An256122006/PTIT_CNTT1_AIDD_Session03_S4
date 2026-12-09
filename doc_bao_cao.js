const REQUIRED_KEYS = ['Tổng số việc', 'Đã xong', 'Quá hạn'];

function stripBom(text) {
  return text.startsWith('\uFEFF') ? text.slice(1) : text;
}

function parseNonNegativeInteger(rawValue) {
  const trimmed = rawValue.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < 0) {
    return null;
  }
  return value;
}

function readReport(text) {
  if (typeof text !== 'string') {
    return {
      ok: false,
      values: null,
      errors: ['Đầu vào báo cáo không phải chuỗi hợp lệ'],
    };
  }

  const lines = stripBom(text).split(/\r\n|\n|\r/);
  const counts = {
    'Tổng số việc': 0,
    'Đã xong': 0,
    'Quá hạn': 0,
  };
  const values = {};
  const errors = [];

  for (const line of lines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) {
      continue;
    }

    const key = line.slice(0, colonIndex).trim();
    if (!REQUIRED_KEYS.includes(key)) {
      continue;
    }

    counts[key] += 1;
    if (counts[key] === 2) {
      errors.push(`Dòng '${key}' xuất hiện nhiều hơn một lần`);
    }

    const rawValue = line.slice(colonIndex + 1);
    const parsed = parseNonNegativeInteger(rawValue);
    if (parsed === null) {
      const displayValue = rawValue.trim() === '' ? '(để trống)' : `'${rawValue.trim()}'`;
      errors.push(
        `Dòng '${key}' có giá trị không hợp lệ: ${displayValue} (cần số nguyên không âm)`
      );
    } else if (counts[key] === 1) {
      values[key] = parsed;
    }
  }

  for (const key of REQUIRED_KEYS) {
    if (counts[key] === 0) {
      errors.push(`Thiếu dòng '${key}'`);
    }
  }

  if (errors.length > 0) {
    return { ok: false, values: null, errors };
  }

  return { ok: true, values, errors: [] };
}

function runCli() {
  const chunks = [];
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => {
    chunks.push(chunk);
  });
  process.stdin.on('end', () => {
    const result = readReport(chunks.join(''));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) {
      for (const err of result.errors) {
        console.error(`Lỗi: ${err}`);
      }
      process.exitCode = 1;
    } else {
      process.exitCode = 0;
    }
  });
}

if (require.main === module) {
  runCli();
}

module.exports = { readReport };
