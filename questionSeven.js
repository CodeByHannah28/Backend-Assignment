function formatName(firstName, lastName) {
  firstName = firstName.trim();
  lastName = lastName.trim();

  return lastName.toUpperCase() + ", " + firstName;

}
console.log(formatName('  esther  ', '  ogbu  '));