let str = 'akshaykumar'
let len = str.length

for (let i = 0; i < len; i++) {
    for (let j = i + 1; j < len; j++) {
        if (str.charAt(i) === str.charAt(j)) {
            console.log(str.charAt(i))
        }
    }
}


