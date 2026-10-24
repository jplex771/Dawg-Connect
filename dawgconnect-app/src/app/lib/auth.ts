// Fake login switch until real authentication is added.
// Set to false to see the logged-out view. The navbar should import this too.

export var isLoggedIn = false;
export function setLoggedIn(value: boolean) {
    isLoggedIn = value;
}
