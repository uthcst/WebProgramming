//inline named export 
export const name = "Nick";
export const age = 18;
export const message = () => {
    return name + ' is ' + age + ' years old.';
};

//named export at the bottom (instead of inline exports):
//const name = "Nick"; const age = 18; const message = ...;
//export {name, age, message};
