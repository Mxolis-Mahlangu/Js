// create a function that repeats a given string a specific number of times. For the purpose of this lab, do not use the built-in .repeat() method.

// . You should create a function named repeatStringNumTimes.
// 2. repeatStringNumTimes should take two parameters.
//3. The function repeatStringNumTimes should always return a string.
// Passed:4. repeatStringNumTimes("*", 3) should return the string ***.
// Passed:5. repeatStringNumTimes("abc", 3) should return the string abcabcabc.
// Passed:6. repeatStringNumTimes("abc", 4) should return the string abcabcabcabc.
// Passed:7. repeatStringNumTimes("abc", 1) should return the string abc.
// Passed:8. repeatStringNumTimes("*", 8) should return the string ********.
// Passed:9. repeatStringNumTimes("abc", -2) should return an empty string ("").
// Passed:10. repeatStringNumTimes("abc", 0) should return "".
// Passed:11. The built-in repeat() method should not be u


function repeatStringNumTimes(str, num) {
  // create a new string since strings are immutable.
  let result = "";

  // loops through the string
  for (let i = 0; i < num; i++) {
    result += str;
  }
  // return the new string
  return result;
}   

