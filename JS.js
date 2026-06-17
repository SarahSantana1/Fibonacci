function generarFibonacci (n) {
    if (n <= 0){
        return [];
    }

    if (n === 1) {
        return [0];
    }

     fibonacci = [0, 1];

    for (let i = 2; i < n; i++) {
        fibonacci.push (fibonacci[i-1] + fibonacci [i-2]);
    } 

    return fibonacci;

    console.log("n = 1");
    console.log(generarFibonacci(1));

    console.log("n = 1");
    console.log(generarFibonacci);

    console.log("n = 10");
    console.log(generarFibonacci(10));


}