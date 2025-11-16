'use strict';

const userProfile = {
    username : 'Patrick kane',
    email : 'PatrickKane@gmail.ru',
    age : 34,
    isLoggedIn : true
};

console.log(userProfile.email);

userProfile.age = 26;

userProfile['user location'] = 'New York';

console.log(userProfile['user location']);