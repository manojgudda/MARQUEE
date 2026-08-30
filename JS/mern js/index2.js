function createUser(name) {
    const password = "secret123";
    return {
        getName: function () {
            return name;
        },
        checkPassword: function (pass) {
            return pass === password;
        }
    };
}

const user = createUser("A1ice");
console.log(user.getName());
console.log(user.checkPassword("123"));
console.log(user.checkPassword("secret123"));