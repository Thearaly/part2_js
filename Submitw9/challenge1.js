function drawStar(width, height) {
  let rectangleString = '';

  if (width <= 0 || height <= 0) {
    return rectangleString;
  }

  for (let i = 0; i < height; i++) {
    for (let j = 0; j < width; j++) {
      rectangleString += '*';
    }
    rectangleString += '\n';
  }

  return rectangleString;
}
console.log(drawStar(3, 4));
console.log(drawStar(5, 2));
console.log(drawStar(5, -2));