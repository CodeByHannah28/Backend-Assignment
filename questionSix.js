const myProfile = {
  name: "Hannah",
  age: 20,
  country: "USA",
  hobby: "Coding"
};

function displayProfile(person) {
  console.log(
    person.name + " is " + person.age + " years old, lives in " + person.country + ", and enjoys " + person.hobby + "."
  );
}

displayProfile(myProfile);