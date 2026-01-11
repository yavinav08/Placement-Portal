// ref: https://gist.github.com/wmbenedetto/5080102
// /* Creating deflate() as a standalone function */
export const deflate = function (source, pathArray, result) {
  
  pathArray = typeof pathArray === "undefined" ? [] : pathArray;
  result = typeof result === "undefined" ? {} : result;

  var key, value, newKey;
  let check = -1;
  for (var i in source) {
    if (source.hasOwnProperty(i)) {
      check = 1;
      key = i;
      value = source[i];

      pathArray.push(key);
      if (typeof value === "object" && value !== null) {
        result = deflate(value, pathArray, result);
      } else {
        newKey = pathArray.join(".");
        result[newKey] = value;
      }

      pathArray.pop();
    }
  }
  if (check == -1) {
    newKey = pathArray.join(".");
    result[newKey] = source;
  }
  return result;
};

export const convertToOneObject = (data) => {
  if (data === null || data === undefined) return [];
  const converted_obj = [];
  for (var i = 0; i < data.length; i++) {
    const currentRow = data[i].toObject();

    converted_obj.push(deflate(currentRow));
  }
  return converted_obj;
};

/*----------- Usage examples -----------*/

// var obj = {
//   foo: {
//     bar: {
//       baz: "SUCCESS!",
//       biz: ["first", "second", "third"],
//     },
//   },
// };

// RETURNS:
// {
//     "foo.bar.baz": "SUCCESS!",
//     "foo.bar.biz.0": "first",
//     "foo.bar.biz.1": "second",
//     "foo.bar.biz.2": "third"
// }
