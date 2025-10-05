let info1 = "Hi"
const info2 = "Hello"
function displayHey() {
    console.log("Hey")
}

const total = (a, b) => a + b
export {
    info1,
    info2,
    displayHey,
    total
}

let showHello = () => {
    console.log("Hello from default export")
}

// export default () => {
//     console.log("Hello from default export dti-woo.js")
// }

export default showHello