function trouble(x, t){
  let result = [x[0]];
  
  for (let i = 1; i<x.length; ++i) {
    if (result[result.length-1] + x[i] !== t) {
      result.push(x[i]);
    }
  }
  
  return result
}