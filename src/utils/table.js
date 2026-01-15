function truncate(text, maxWidth, ellipsis = '...') {
  if (text.length <= maxWidth) {
    return text;
  }
  return text.substring(0, maxWidth - ellipsis.length) + ellipsis;
}

function calculateColumnWidths(headers, rows, options = {}) {
  const {
    minRepoWidth = 12,
    maxRepoWidth = 20,
    minBranchWidth = 15,
    consoleWidth = process.stdout.columns || 80
  } = options;

  const columnWidths = {};
  const isTruncated = {};
  const originalContentWidths = {};

  headers.forEach((header, index) => {
    columnWidths[index] = header.length;
  });

  rows.forEach(row => {
    row.forEach((cell, index) => {
      const cellLength = String(cell).length;
      if (cellLength > columnWidths[index]) {
        columnWidths[index] = cellLength;
      }
      originalContentWidths[index] = cellLength;
    });
  });

  columnWidths[1] = Math.max(columnWidths[1], 7);

  if (columnWidths[2] < minRepoWidth) {
    columnWidths[2] = minRepoWidth;
  }
  if (columnWidths[2] > maxRepoWidth) {
    isTruncated[2] = originalContentWidths[2] > maxRepoWidth;
    columnWidths[2] = maxRepoWidth;
  }

  const fixedWidth = columnWidths[0] + columnWidths[1] + 5;
  const availableForBranch = consoleWidth - fixedWidth - 1;

  if (columnWidths[3] < minBranchWidth) {
    columnWidths[3] = minBranchWidth;
  }
  if (columnWidths[3] > availableForBranch) {
    isTruncated[3] = originalContentWidths[3] > availableForBranch;
    columnWidths[3] = availableForBranch;
  }

  return { columnWidths, isTruncated, originalContentWidths };
}

function generateSeparator(columnWidths, isTruncated = {}) {
  const widths = Object.values(columnWidths);
  const indices = Object.keys(columnWidths).map(Number);
  
  const topLine = ['╭'];
  const middleLine = ['├'];
  const bottomLine = ['╰'];
  
  widths.forEach((width, i) => {
    const index = indices[i];
    const sepWidth = isTruncated[index] ? width + 1 : width + 2;
    
    topLine.push('─'.repeat(sepWidth));
    topLine.push(i < widths.length - 1 ? '┬' : '╮');
    
    middleLine.push('─'.repeat(sepWidth));
    middleLine.push(i < widths.length - 1 ? '┼' : '┤');
    
    bottomLine.push('─'.repeat(sepWidth));
    bottomLine.push(i < widths.length - 1 ? '┴' : '╯');
  });
  
  return {
    top: topLine.join(''),
    middle: middleLine.join(''),
    bottom: bottomLine.join('')
  };
}

function formatRow(cells, columnWidths, colors = {}) {
  let row = '│';
  cells.forEach((cell, index) => {
    const width = columnWidths[index];
    const content = truncate(String(cell), width);
    row += ' ' + content.padEnd(width) + ' │';
  });
  return row;
}

function applyColors(text, colorFn) {
  if (typeof colorFn === 'function') {
    return colorFn(text);
  }
  return text;
}

function formatTable(headers, rows, options = {}) {
  const { colors = {} } = options;
  
  const { columnWidths, isTruncated } = calculateColumnWidths(headers, rows, options);
  const separators = generateSeparator(columnWidths, isTruncated);

  const output = [];

  output.push(applyColors(separators.top, colors.border));
  
  const headerRow = formatRow(headers, columnWidths);
  output.push(applyColors(headerRow, colors.header));
  
  output.push(applyColors(separators.middle, colors.border));
  
  rows.forEach(row => {
    const formattedRow = formatRow(row, columnWidths);
    output.push(applyColors(formattedRow, colors.row));
  });
  
  output.push(applyColors(separators.bottom, colors.border));

  return output.join('\n');
}

module.exports = {
  truncate,
  calculateColumnWidths,
  generateSeparator,
  formatRow,
  formatTable
};
